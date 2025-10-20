import { useState } from "react";
import Header from "./Header";
import MainArea from "./MainArea";
import SideBar from "./SideBar";
import { Outlet } from "react-router";

export function AppLayout() {
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <SideBar
        desktopSidebarOpen={desktopSidebarOpen}
        setDesktopSidebarOpen={setDesktopSidebarOpen}
      />
      <div
        className={`${
          desktopSidebarOpen ? "lg:ml-64" : "lg:ml-16"
        } flex pt-16 flex-1 min-h-screen overflow-y-auto transition-all duration-300`}
      >
        <MainArea>
          <Outlet />
        </MainArea>
      </div>
    </div>
  );
}
