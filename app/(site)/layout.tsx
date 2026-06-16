import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { getMenu, getSettings } from "@/lib/data";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menu, settings] = await Promise.all([getMenu(), getSettings()]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader menu={menu} company={settings.company} />
      <main className="flex-1">{children}</main>
      <SiteFooter menu={menu} company={settings.company} />
    </div>
  );
}
