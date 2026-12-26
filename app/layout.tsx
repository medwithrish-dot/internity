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
  title: "Internity | UK internship preparation",
  description:
    "Track UK internship applications, practise aptitude tests, play cognitive games, learn to code and rehearse interviews.",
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
