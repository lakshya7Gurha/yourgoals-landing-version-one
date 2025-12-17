"use client";

import {
  Navbar as ResizableNavbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
} from "@/components/ui/resizable-navbar";
import { WaitlistButton } from "@/components/ui/waitlist-button";

export const Navbar = () => {
  return (
    <ResizableNavbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <WaitlistButton variant="primary" size="md" showCounter={false} showTimer={false} />
          </div>
          <div className="lg:hidden">
            <NavbarButton variant="primary" className="text-sm px-4 py-2 rounded-xl">Join Waitlist</NavbarButton>
          </div>
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <div className="flex items-center gap-2">
            <WaitlistButton
              variant="primary"
              size="sm"
              showCounter={false}
              showTimer={false}
              className="h-10 px-4"
            />
          </div>
        </MobileNavHeader>
      </MobileNav>
    </ResizableNavbar>
  );
};
