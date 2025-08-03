import React from "react";

const Sidebar: React.FC = () => (
  <aside className="hidden md:block fixed left-0 top-16 bottom-0 w-60 p-4 bg-gray-800 text-white">
    <nav>
      <ul>
        <li>Menu item 1</li>
        <li>Menu item 2</li>
      </ul>
    </nav>
  </aside>
);

export default Sidebar;
