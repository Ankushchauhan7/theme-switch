import React from "react";
import CardList from "../components/CardList";
import { useTheme } from "../context/ThemeContext";

const Home: React.FC = () => {
  const { theme } = useTheme();
  return (
    <section
      className={
        theme === "theme1"
          ? "font-family-inter"
          : theme === "theme2"
          ? "font-family-merriweather"
          : "font-family-pacifico"
      }
    >
      <h1 className="text-2xl font-bold mb-2">
        Welcome to Hipster Inc Store
      </h1>
      <p className="mb-4">Browse contemporary themes and product demos.</p>
      <button className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white transition mb-6">
        Shop Now
      </button>
      <CardList />
    </section>
  );
};

export default Home;
