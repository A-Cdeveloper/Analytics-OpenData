import React from "react";

const MainArea = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="p-6">{children}</div>
    </main>
  );
};

export default MainArea;
