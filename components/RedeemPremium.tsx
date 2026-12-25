"use client";
import { useState } from "react";

export default function RedeemPremium() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <form className="stack" onSubmit={async event => {
      event.preventDefault();
      if (busy) return;
      const code = new FormData(event.currentTarget).get("code");
      setBusy(true);
      setMessage("");
      try {
        const response = await fetch("/api/premium/redeem", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });
        const result = await response.json();
        if (response.ok && result.ok) return window.location.reload();
        setMessage(result.error || "Please try again.");
      } catch {
        setMessage("Check your connection and try again.");
      }
      setBusy(false);
    }}>
      <label htmlFor="giftCode">Enter your 16-character code to activate Premium on this account.</label>
      <div className="row" style={{flexWrap:"wrap"}}>
        <input id="giftCode" name="code" required maxLength={32} autoComplete="off" spellCheck={false}
          style={{padding:12,borderRadius:10,border:"1px solid #afc1ec",maxWidth:"100%",letterSpacing:2,textTransform:"uppercase"}} />
        <button className="btn" disabled={busy}>{busy ? "Checking…" : "Redeem code"}</button>
      </div>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}
