import React from "react";
import { Outlet } from "react-router";
import { Header } from "./components/Header";
import Sidebar from "./components/Sidebar";
import { useTheme } from "./context/ThemeContext";
import { AnimatePresence, motion } from "motion/react";

const App: React.FC = () => {
  const { theme } = useTheme();

  return (
    <>
      <Header />
      {theme === "theme2" && <Sidebar />}
      <AnimatePresence mode="wait">
        <motion.main
          key={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className={`pt-20 px-4 md:px-8 min-h-screen transition-colors duration-500 
            ${theme === "theme1" ? "bg-gray-50 text-gray-900" : ""}
            ${
              theme === "theme2"
                ? "bg-gray-900 text-white font-serif md:ml-60"
                : ""
            }
            ${
              theme === "theme3"
                ? "bg-amber-100 text-purple-800 font-pacifico"
                : ""
            }`}
        >
          <Outlet />
          <footer className="mt-12 p-4 text-xs border-t text-center">
            Hipster Pte. Ltd. | #01-04, 75 Ayer Rajah Crescent, 139953,
            Singapore <br />
            UEN. 201621408D | Contact: +6582314107 | Email: hr@hipster-inc.com
          </footer>
        </motion.main>
      </AnimatePresence>
    </>
  );
};

export default App;
