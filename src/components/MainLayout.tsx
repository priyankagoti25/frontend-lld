import React from "react";
import { Link, Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div>
      <Link
        to="/"
        className="px-3 py-2 font-medium text-center text-neutral-800 bg-green-300 rounded-lg"
      >
        Home
      </Link>
      <div className="my-4">
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;
