import Image from "next/image";
import tablet from "@/public/assets/tablet.png";
import { inter } from "@/app/fonts";

export default function Hero() {
  return (
    <section
      className="w-full text-white pt-5 pb-0 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0A1A15 0%, #0F2A20 100%)"
      }}
    >
      <div
        className={`max-w-[1150px] mx-auto px-4 md:px-6 flex flex-col items-center text-center ${inter.className}`}
      >

        <a
          href="#cta"
          className="px-8 md:px-10 py-3 rounded-md text-[14px] md:text-[16px] font-bold tracking-wide border border-white/10 shadow-[0_4px_10px_rgba(0,0,0,0.25)]"
          style={{
            background: "linear-gradient(180deg, #577E62 0%, #2C4138 100%)",
            boxShadow:
              "0 0 12px rgba(255, 255, 255, 0.12), 0 0 22px rgba(87, 126, 98, 0.32), inset 0 0 8px rgba(255, 255, 255, 0.10)"
          }}
        >
          COMPRE 1 E LEVE 8, COM 84% DE DESCONTO.
        </a>

        <h1 className="mt-8 text-[32px] md:text-[54px] font-black leading-[1.15] drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)] max-w-[1050px] break-words">
          A imersão para dominar o Italiano de uma vez por todas
        </h1>

        <p className="mt-7 text-[17px] md:text-[20px] text-gray-200 leading-relaxed max-w-[1050px] font-bold break-words">
          Turbine seu italiano de uma forma leve, direta e atualizada, focado no que realmente importa:
          <strong> falar, entender e ser aprovado no Teste B1</strong> – o certificado oficial que abre portas na Itália.
        </p>

        <p className="mt-5 text-[16px] md:text-[18px] text-gray-300 leading-relaxed max-w-[1050px] font-bold break-words">
          Adquira agora o <strong>Combo Imersão Prática de Italiano</strong> e faça parte da escola online que transforma
          qualquer iniciante em alguém capaz de se comunicar com confiança.
        </p>

        <a
          href="#cta"
          className="mt-10 px-10 md:px-16 py-4 md:py-5 rounded-md text-[18px] md:text-[22px] font-bold tracking-wide shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-transform hover:scale-[1.04]"
          style={{
            background: "#B91C1C"
          }}
        >
          QUERO ENTRAR NA IMERSÃO
        </a>
      </div>

      <div className="w-full flex justify-center mt-14 mb-0 pb-0 overflow-hidden">
        <Image
          src={tablet}
          alt="Tablet"
          className="w-full max-w-[820px] h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
          priority
        />
      </div>
    </section>
  );
}