import { AppLayout } from "@/components/layout/app-layout";

// Signed-in area (tools, requests, loans…): navbar + sidebar.
export default function Layout({ children }: LayoutProps<"/[locale]">) {
  return <AppLayout>{children}</AppLayout>;
}
