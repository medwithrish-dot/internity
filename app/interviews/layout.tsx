import "./prep.css";
import HubNav from "@/components/HubNav";
export const metadata = { title: "Interview practice · Internity" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="interviewArea">
      <div className="interviewShell">
        <HubNav />
        {children}
      </div>
    </div>
  );
}
