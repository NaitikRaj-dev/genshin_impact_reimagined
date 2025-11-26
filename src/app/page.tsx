
import About from "@/components/About";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
  <main className="min-h-screen w-screen overflow-x-hidden">
    <Navbar/>
    <Hero/>
  <About/>
  <Features/>
    </main>

  );
}
