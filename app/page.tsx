
import Hero from "@/components/Hero";
import Problema from "@/components/Problema";

import Secao3 from "@/components/Secao3";
import Secao4 from "@/components/Secao4";
import Secao5 from "@/components/Secao5";

export default function Home() {
  return (
    <main className="w-full min-h-screen">

      <Hero />
      <Problema />
      <Secao3 />
      <Secao4 />
      <Secao5 />
    </main>
  );
}