import react from "react";
import Hero from "../components/hero.jsx";
import RecentlyAdded from "../components/recentlyAdded.jsx";

export default function Home() {
  return <div className="bg-zinc-900 text-white px-10 py-8">
    <Hero />
    <RecentlyAdded />
  </div>;
}
