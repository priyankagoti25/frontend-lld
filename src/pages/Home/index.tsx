import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="grid gap-2 grid-cols-6">
      <Link
        to="/auto-complete-search"
        className="px-3 py-2 font-medium text-center text-neutral-800 bg-green-300 rounded-lg"
      >
        Auto Complete Search
      </Link>
      <Link
        to="/file-explorer"
        className="px-3 py-2 font-medium text-center text-neutral-800 bg-green-300 rounded-lg"
      >
        File Explorer
      </Link>
      <Link
        to="/infinite-scroll"
        className="px-3 py-2 font-medium text-center text-neutral-800 bg-green-300 rounded-lg"
      >
        Infinite Scroll
      </Link>
    </div>
  );
};

export default Home;
