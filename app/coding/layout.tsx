import HubNav from "@/components/HubNav";
export const metadata = { title: "Python coding lab · Internity" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HubNav coding />
      {children}
    </>
  );
}
