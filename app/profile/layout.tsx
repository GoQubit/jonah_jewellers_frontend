"use client"
import { usePathname } from "next/navigation";
import CustomPageHeader from "@/components/ui/CustomHeader";

const TITLES: Record<string, string> = {
  "/profile": "My Profile",
  "/profile/edit": "Edit Profile",
  "/profile/complete": "Complete Profile",
}

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <div className="min-h-screen bg-cream">
      <CustomPageHeader title={TITLES[pathname] || "Back"} />
      <main>{children}</main>
    </div>
  );
}
