import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import "./showcase.css";
import "./workspace.css";
import "./studio.css";
import "./scale.css";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { viewer } from "@/lib/store";
import { sessionLimitsEnabled } from "@/lib/sessionPolicy";
import SessionMeter from "@/components/SessionMeter";
export const metadata = {
  title: "Internity | Internships, vacation schemes and graduate jobs",
  description:
    "Prepare for UK spring weeks, internships, vacation schemes and graduate roles across finance, tech, law, consulting and engineering.",
  icons: { icon: "/mark.svg" },
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await viewer();
  return (
    <html lang="en-GB">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Navbar signedIn={!!user} />
        <div id="content">{children}</div>
        <footer>
          <div className="wrap row">
            <b>© Internity</b>
            <Link href="/learn">Student guides</Link>
            <Link href="/applications">Applications</Link>
            <Link href="/pricing">Plans</Link>
            <Link href="/account">Account & privacy</Link>
            {user && sessionLimitsEnabled() && <SessionMeter />}
            <a href="/library-notices.txt">Library licences</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
