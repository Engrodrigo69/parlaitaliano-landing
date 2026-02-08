"use client";

import { BadgeCheck } from "lucide-react";

export default function Secao5() {
  return (
    <section
      className="w-full text-white py-16 px-6"
      style={{
        background: "linear-gradient(180deg, #0A1A15 0%, #0F2A20 100%)"
      }}
    >
      <div className="max-w-[1400px] mx-auto">

        <h2 className="text-center font-black text-[32px] md:text-[48px] leading-[1.15] text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]">
          A Imersão que te leva ao Italiano da vida real
        </h2>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 justify-items-center">

          {[1,2,3,4].map((i) => (
            <div
              key={i}
              className="rounded-3xl p-6 md:p-8 w-full max-w-[500px] text-center flex flex-col items-center border border-white/15 bg-[#0F2A20]/70 backdrop-blur-xl shadow-[0_20px_36px_rgba(0,0,0,0.28)]"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-4 bg-[#1A3A2C] text-[#E6F4EC] shadow-inner">
                <BadgeCheck className="w-10 h-10 md:w-12 md:h-12" strokeWidth={2.2} />
              </div>

              {i === 1 && (
                <>
                  <h3 className="text-[20px] md:text-[26px] font-bold mb-2">Prático para o dia a dia</h3>
                  <p className="text-[16px] md:text-[18px] leading-relaxed text-gray-200">
                    Conteúdos organizados para encaixar no seu dia a dia, mesmo com pouco tempo disponível — constância sem sobrecarga.
                  </p>
                </>
              )}

              {i === 2 && (
                <>
                  <h3 className="text-[20px] md:text-[26px] font-bold mb-2">Foco total em conversação</h3>
                  <p className="text-[16px] md:text-[18px] leading-relaxed text-gray-200">
                    Chega de só entender gramática. Você aprende a falar, ouvir e pensar em italiano, com prática guiada desde o início.
                  </p>
                </>
              )}

              {i === 3 && (
                <>
                  <h3 className="text-[20px] md:text-[26px] font-bold mb-2">Italiano para a vida real</h3>
                  <p className="text-[16px] md:text-[18px] leading-relaxed text-gray-200">
                    Aprenda o italiano usado no dia a dia, com situações reais de viagem, família, trabalho e convivência — nada de frases soltas sem contexto.
                  </p>
                </>
              )}

              {i === 4 && (
                <>
                  <h3 className="text-[20px] md:text-[26px] font-bold mb-2">Ideal para viagens e cidadania</h3>
                  <p className="text-[16px] md:text-[18px] leading-relaxed text-gray-200">
                    Prepare-se para se comunicar com segurança na Itália e dar passos reais rumo à cidadania italiana.
                  </p>
                </>
              )}
            </div>
          ))}

        </div>

        <div className="mt-14 w-full flex justify-center">
          <a
            href="#cta"
            className="flex items-center justify-center w-full max-w-[360px] px-8 py-4 rounded-md text-[16px] md:text-[18px] font-semibold tracking-wide shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition-transform hover:scale-[1.04] bg-[#B91C1C] text-white"
          >
            QUERO ENTRAR NA IMERSÃO
          </a>
        </div>

      </div>
    </section>
  );
}