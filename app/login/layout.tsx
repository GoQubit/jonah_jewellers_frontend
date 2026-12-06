import CustomPageHeader from "@/components/ui/CustomHeader";

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream">
      <CustomPageHeader title="Back" />
      <main>{children}</main>
    </div>
  );
}