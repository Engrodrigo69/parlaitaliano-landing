"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Secao4() {
  const imagens = [
    "/assets/carrossel1.avif",
    "/assets/carrossel2.avif",
    "/assets/carrossel3.avif",
    "/assets/carrossel4.avif",
    "/assets/carrossel5.avif",
    "/assets/carrossel6.avif",
    "/assets/carrossel7.avif",
    "/assets/carrossel8.avif",
  ];

  const lista = [...imagens, ...imagens];

  const faixaRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0);

  // largura responsiva REAL
  const larguraCard =
    typeof window !== "undefined"
      ? window.innerWidth < 380
        ? 160
        : window.innerWidth < 480
        ? 190
        : window.innerWidth < 768
        ? 230
        : 300
      : 300;

  // 🔥 AQUI ESTÁ A CORREÇÃO
  const alturaCard =
    typeof window !== "undefined" && window.innerWidth < 768
      ? larguraCard * 1.6 // mobile mais alto → nunca corta
      : larguraCard * 1.25; // desktop igual ao original

  const gap = 16;
  const passo = larguraCard + gap;

  const mover = (quantidade = 1) => {
    const faixa = faixaRef.current;
    if (!faixa) return;

    faixa.style.transition = "transform 0.7s ease";
    setPos((prev) => prev + quantidade * passo);
  };

  useEffect(() => {
    const faixa = faixaRef.current;
    if (!faixa) return;

    faixa.style.transform = `translateX(-${pos}px)`;

    const limite = imagens.length * passo;

    if (pos >= limite) {
      setTimeout(() => {
        faixa.style.transition = "none";
        setPos(0);
        faixa.style.transform = "translateX(0px)";
      }, 700);
    }
  }, [pos, passo]);

  useEffect(() => {
    const tempo = Math.floor(Math.random() * (2300 - 1500) + 1500);

    const timer = setTimeout(() => mover(1), tempo);

    return () => clearTimeout(timer);
  }, [pos, passo]);

  return (
    <section className="w-full bg-white text-[#111827] py-14 px-6">
      <div className="max-w-[1100px] mx-auto">

        <h2 className="text-center font-black text-[40px] md:text-[52px] leading-[1.1] text-[#E0102F]">
          Conteúdos exclusivos para imergir na cultura Italiana
        </h2>

        <p className="mt-4 text-center text-[18px] leading-[24px] font-semibold text-[#374151] max-w-[800px] mx-auto">
          Com a <span className="font-black text-[#E0102F]">Imersão Prática de Italiano</span>, você não precisa se preocupar com métodos engessados ou promessas que não entregam.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">

          <button
            onClick={() => mover(-1)}
            className="p-3 rounded-full bg-[#E0102F] text-white hover:bg-[#b50d26] cursor-pointer shadow-lg hover:scale-110 transition"
          >
            <ChevronLeft size={28} />
          </button>

          {/* VIEWPORT */}
          <div className="overflow-hidden w-full max-w-[930px]">
            <div
              ref={faixaRef}
              className="flex"
              style={{
                width: `${lista.length * passo}px`,
                gap: `${gap}px`,
              }}
            >
              {lista.map((src, i) => (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden shadow-xl bg-[#E0102F] flex-shrink-0 max-w-full"
                  style={{
                    width: `${larguraCard}px`,
                    height: `${alturaCard}px`,
                  }}
                >
                  <Image
                    src={src}
                    alt={`Card ${i}`}
                    width={larguraCard}
                    height={alturaCard}
                    className="
                      w-full h-full
                      object-contain
                      bg-black
                    "
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => mover(1)}
            className="p-3 rounded-full bg-[#E0102F] text-white hover:bg-[#b50d26] cursor-pointer shadow-lg hover:scale-110 transition"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        <p className="mt-10 text-center text-[20px] font-black text-[#111827]">
          VALOR DOS CONTEÚDOS:{" "}
          <span className="line-through text-[#E0102F]">R$ 397,00</span>
        </p>

        <div className="mt-6 w-full flex justify-center">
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