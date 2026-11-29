"use client";

import Header from "@/components/shared/Header";
import HomeExperience from "@/components/Home/HomeExperience";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-[#F7F5ED]">
      <Header />
      <HomeExperience />
    </div>
  );
}