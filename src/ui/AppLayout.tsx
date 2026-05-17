import React, { use, useState } from "react";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import MenuMobile from "./MenuMobile";

export default function AppLayout() {
  return (
    <section className="relative">
      <Header />
      <main>
        <Outlet />
      </main>
      <MenuMobile />
    </section>
  );
}
