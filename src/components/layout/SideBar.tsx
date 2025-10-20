import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import Navbar from "./Navbar";

const SideBar = ({
  desktopSidebarOpen,
  setDesktopSidebarOpen,
}: {
  desktopSidebarOpen: boolean;
  setDesktopSidebarOpen: (open: boolean) => void;
}) => {
  return (
    <>
      <aside
        className={`hidden lg:block w-64 bg-card border-r border-border fixed left-0 top-16 bottom-0 z-10 overflow-y-auto transition-transform duration-300 ${
          desktopSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="py-4 px-1 pt-12 relative">
          {/* Absolute positioned close button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDesktopSidebarOpen(false)}
            className="absolute top-4 right-4 h-8 w-8 z-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Navbar />
        </div>
      </aside>

      {!desktopSidebarOpen && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setDesktopSidebarOpen(true)}
          className="hidden lg:flex fixed left-4 top-20 z-40 h-10 w-10 bg-card border border-border shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      )}
    </>
  );
};

export default SideBar;
