import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { viewer } from "@/lib/store";
export const metadata = {
  title: "Internity | UK internship preparation",
  description:
    "Practise aptitude tests, play cognitive games and rehearse interviews for UK internships and graduate schemes.",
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
            <Link href="/pricing">Plans</Link>
            <Link href="/account">Account & privacy</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
