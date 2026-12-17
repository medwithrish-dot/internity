"use client";
import { post } from "@/lib/post";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function SessionActions({
  id,
  rev,
  print = false,
}: {
  id: string;
  rev: number;
  print?: boolean;
}) {
  const router = useRouter(),
    [error, err] = useState("");
  return (
    <div className="row noPrint">
      {print && (
        <button className="btn alt" onClick={() => window.print()}>
          Print / save PDF
        </button>
      )}
      <button
        className="link error"
        onClick={async () => {
          if (
            confirm(
              "Permanently delete this session and its report? Daily usage is retained.",
            )
          ) {
            try {
              await post({ action: "delete", id, rev });
              router.replace("/dashboard");
              router.refresh();
            } catch (e) {
              err((e as Error).message);
            }
          }
        }}
      >
        Delete session
      </button>
      {error}
    </div>
  );
}
