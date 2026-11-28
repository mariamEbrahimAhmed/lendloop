import { SiteHeader } from "@/components/layout/site-header";

// Public pages (home, sign-in, sign-up): navbar only, no sidebar.
export default function Layout({ children }: LayoutProps<"/[locale]">) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}
