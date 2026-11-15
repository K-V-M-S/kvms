import { Hero } from "@/components/sections/Hero";
import { Purpose } from "@/components/sections/Purpose";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { Solutions } from "@/components/sections/Solutions";
import { Philosophy } from "@/components/sections/Philosophy";
import { Principles } from "@/components/sections/Principles";
import { Vision } from "@/components/sections/Vision";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Purpose />
      <ProductShowcase />
      <Solutions />
      <Philosophy />
      <Principles />
      <Vision />
      <FinalCTA />
    </>
  );
}
