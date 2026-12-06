import CustomPageHeader from "@/components/ui/CustomHeader";

export default function PaymenyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream">
      <CustomPageHeader title="Payment Gateway" />
      <main>{children}</main>
    </div>
  );
}