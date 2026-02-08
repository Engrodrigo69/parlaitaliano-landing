"use client";

import { BadgeCheck } from "lucide-react";

export default function Secao5() {
  return (
    <section
      className="w-full text-white py-20 px-6"
      style={{
        background: "linear-gradient(180deg, #0A1A15 0%, #0F2A20 100%)"
      }}
    >
      <div className="max-w-[1400px] mx-auto">

        {/* TÍTULO */}
        <h2 className="text-center font-black text-[50px] md:text-[66px] leading-[1.1] text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]">
          A Imersão que te leva ao Italiano da vida real
        </h2>

        {/* GRID — gaps iguais */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 place-items-center">

          {/* CARD 1 */}
          <div className="rounded-3xl p-8 w-[520px] text-center flex flex-col items-center border border-white/15 bg-[#0F2A20]/70 backdrop-blur-xl shadow-[0_20px_36px_rgba(0,0,0,0.28)]">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mb-0 bg-[#1A3A2C] text-[#E6F4EC] shadow-inner">
              <BadgeCheck className="w-16 h-16" strokeWidth={2.4} />
            </div>
            <h3 className="text-[32px] font-bold mb-0">Prático para o dia a dia</h3>
            <p className="text-[22px] leading-relaxed text-gray-200">
              Conteúdos organizados para encaixar no seu dia a dia, mesmo com pouco tempo disponível — constância sem sobrecarga.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="rounded-3xl p-8 w-[520px] text-center flex flex-col items-center border border-white/15 bg-[#0F2A20]/70 backdrop-blur-xl shadow-[0_20px_36px_rgba(0,0,0,0.28)]">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mb-0 bg-[#1A3A2C] text-[#E6F4EC] shadow-inner">
              <BadgeCheck className="w-16 h-16" strokeWidth={2.4} />
            </div>
            <h3 className="text-[32px] font-bold mb-0">Foco total em conversação</h3>
            <p className="text-[22px] leading-relaxed text-gray-200">
              Chega de só entender gramática. Você aprende a falar, ouvir e pensar em italiano, com prática guiada desde o início.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="rounded-3xl p-8 w-[520px] text-center flex flex-col items-center border border-white/15 bg-[#0F2A20]/70 backdrop-blur-xl shadow-[0_20px_36px_rgba(0,0,0,0.28)]">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mb-0 bg-[#1A3A2C] text-[#E6F4EC] shadow-inner">
              <BadgeCheck className="w-16 h-16" strokeWidth={2.4} />
            </div>
            <h3 className="text-[32px] font-bold mb-0">Italiano para a vida real</h3>
            <p className="text-[22px] leading-relaxed text-gray-200">
              Aprenda o italiano usado no dia a dia, com situações reais de viagem, família, trabalho e convivência — nada de frases soltas sem contexto.
            </p>
          </div>

          {/* CARD 4 */}
          <div className="rounded-3xl p-8 w-[520px] text-center flex flex-col items-center border border-white/15 bg-[#0F2A20]/70 backdrop-blur-xl shadow-[0_20px_36px_rgba(0,0,0,0.28)]">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mb-0 bg-[#1A3A2C] text-[#E6F4EC] shadow-inner">
              <BadgeCheck className="w-16 h-16" strokeWidth={2.4} />
            </div>
            <h3 className="text-[32px] font-bold mb-0">Ideal para viagens e cidadania</h3>
            <p className="text-[22px] leading-relaxed text-gray-200">
              Prepare-se para se comunicar com segurança na Itália e dar passos reais rumo à cidadania italiana.
            </p>
          </div>

        </div>

        {/* BOTÃO */}
        <div className="mt-16 w-full flex justify-center">
          <a
            href="#cta"
            className="flex items-center justify-center w-full max-w-[360px] px-8 py-4 rounded-md text-[18px] font-semibold tracking-wide shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition-transform hover:scale-[1.04] bg-[#B91C1C] text-white"
          >
            QUERO ENTRAR NA IMERSÃO
          </a>
        </div>

      </div>
    </section>
  );
}