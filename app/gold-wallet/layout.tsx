import CustomPageHeader from "@/components/ui/CustomHeader";

export default function GoldWalletLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream">
      <CustomPageHeader title="Gold Wallet" />
      <main>{children}</main>
    </div>
  );
}
