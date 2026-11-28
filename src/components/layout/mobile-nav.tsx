"use client";
// Client: open/closed state (useState) and clicks.

import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { NavMenu, type NavItem } from "./nav-menu";

type MobileNavProps = {
  items: NavItem[];
  labels: { open: string; close: string; title: string; description: string };
};

/**
 * Phones only (hidden from `md` up, where the sidebar shows): a menu button in the
 * navbar that opens the page list in a drawer.
 */
export function MobileNav({ items, labels }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      trigger={
        <Button variant="ghost" size="icon" className="md:hidden" aria-label={labels.open}>
          <MenuIcon />
        </Button>
      }
      title={labels.title}
      description={labels.description}
      closeLabel={labels.close}
      className="pt-10"
    >
      <NavMenu items={items} onNavigate={() => setOpen(false)} />
    </Drawer>
  );
}
