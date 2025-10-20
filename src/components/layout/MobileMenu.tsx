import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "../ui/sheet";
import Navbar from "./Navbar";

const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 pt-8">
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <Navbar className="flex-1 p-4" />
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
