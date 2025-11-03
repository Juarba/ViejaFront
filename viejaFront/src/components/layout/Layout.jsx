import React from "react";
import LayoutNav from "./LayoutNav";
import LayoutFooter from "./LayoutFooter";

const Layout = ({ children }) => {
  return (
    <div className="min-h-[100vh] grid grid-rows-[auto_1fr_auto] bg-zinc-50 text-zinc-900">
      <LayoutNav />
      <main className="mx-auto w-full max-w-7xl px-4 py-6">{children}</main>
      <LayoutFooter />
    </div>
  );
};

export default Layout;