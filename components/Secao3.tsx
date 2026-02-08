import Image from "next/image";
import sec3img from "@/public/assets/sec3-1.png";
import foto1 from "@/public/assets/foto1.png";
import icon1 from "@/public/assets/icon1.png";
import { ShieldCheck, Lock, Trophy, CheckCircle, BadgeCheck } from "lucide-react";

export default function Secao3Parte1() {
  return (
    <section className="w-full bg-white text-[#111827] py-20 px-6">
      <div className="max-w-[1000px] mx-auto">

        {/* PRIMEIRA LINHA — DUAS COLUNAS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div className="w-full flex justify-center md:justify-start">
            <Image
              src={sec3img}
              alt="Imersão Prática de Italiano"
              className="w-full max-w-[480px] rounded-3xl object-cover"
              priority
            />
          </div>

          <div className="flex flex-col justify-center max-w-[420px]">

            <h2 className="font-black text-[46px] md:text-[58px] leading-[1.05] text-[#E0102F]">
              A boa notícia
            </h2>

            <p className="mt-5 text-[20px] leading-[22px] font-semibold text-justify text-[#374151]">
              Aprender italiano não precisa ser assim.
            </p>

            <p className="mt-4 text-[20px] leading-[22px] font-semibold text-justify text-[#374151]">
              Com a{" "}
              <span className="font-black text-[#E0102F]">
                Imersão Prática de Italiano
              </span>{" "}
              você não precisa se preocupar com métodos engessados ou promessas que não entregam.
            </p>

            <p className="mt-4 text-[20px] leading-[22px] font-semibold text-justify text-[#374151]">
              Aqui você encontra exatamente o que faltava:{" "}
              <span className="font-black text-[#E0102F]">
                um caminho estruturado descomplicado e que realmente funciona.
              </span>
            </p>

            <a
              href="#cta"
              className="mt-8 flex items-center justify-center w-full md:w-auto px-6 md:px-14 py-4 rounded-md text-[18px] font-semibold tracking-wide shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition-transform hover:scale-[1.04] bg-[#B91C1C] text-white"
            >
              QUERO ENTRAR NA IMERSÃO
            </a>
          </div>
        </div>

        {/* TÍTULO */}
        <h3 className="mt-20 text-center font-black text-[46px] md:text-[58px] leading-[1.1] text-[#E0102F]">
          Preparamos uma imersão para você que:
        </h3>

        {/* SEGUNDA PARTE — DUAS COLUNAS */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* FOTO — ALTURA REDUZIDA PARA ALINHAR O BOTTOM */}
          <div className="flex justify-center md:justify-start">
            <Image
              src={foto1}
              alt="Foto da imersão"
              className="w-full max-w-[420px] max-h-[580px] h-auto rounded-3xl object-cover"
            />
          </div>

          {/* COLUNA DIREITA — ÍCONE + TEXTO */}
          <div className="flex flex-col gap-10">

            <div className="flex items-start gap-4">
              <Image src={icon1} alt="Ícone" width={80} height={80} className="w-[80px] h-[80px]" />
              <p className="text-[20px] leading-[22px] font-semibold text-[#374151] text-justify">
                <strong>Deseja sair da imersão com resultado visível</strong>, sentindo evolução real, mais confiança para falar e uma base sólida.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Image src={icon1} alt="Ícone" width={80} height={80} className="w-[80px] h-[80px]" />
              <p className="text-[20px] leading-[22px] font-semibold text-[#374151] text-justify">
                <strong>Sonha em viajar para a Itália</strong> e deseja se comunicar com autonomia em situações do dia a dia.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Image src={icon1} alt="Ícone" width={80} height={80} className="w-[80px] h-[80px]" />
              <p className="text-[20px] leading-[22px] font-semibold text-[#374151] text-justify">
                <strong>Quer se preparar para o Teste B1</strong> com tudo que precisa para entender, falar e ser aprovado sem enrolação.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Image src={icon1} alt="Ícone" width={80} height={80} className="w-[80px] h-[80px]" />
              <p className="text-[20px] leading-[22px] font-semibold text-[#374151] text-justify">
                <strong>Não quer mais perder tempo</strong> com métodos longos, teóricos e que não levam à fala prática.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Image src={icon1} alt="Ícone" width={80} height={80} className="w-[80px] h-[80px]" />
              <p className="text-[20px] leading-[22px] font-semibold text-[#374151] text-justify">
                <strong>Não quer mais perder tempo</strong> com métodos longos, teóricos e que não levam à fala prática.
              </p>
            </div>

          </div>
        </div>

        {/* CONTÊINER VERMELHO RESPONSIVO */}
        <div className="mt-10 w-full flex justify-center">
          <div className="w-full max-w-[1200px] bg-[#B91C1C] text-white rounded-3xl py-3 px-6">

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">

              {/* Selo de Qualidade */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 min-w-[180px]">
                <BadgeCheck size={70} className="shrink-0" />
                <p className="font-semibold text-[18px] leading-tight text-center md:text-left">
                  Selo de Qualidade
                </p>
              </div>

              {/* Compra Segura */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 min-w-[180px]">
                <Lock size={70} className="shrink-0" />
                <p className="font-semibold text-[18px] leading-tight text-center md:text-left">
                  Compra Segura
                </p>
              </div>

              {/* Satisfação Garantida (Troféu) */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 min-w-[180px]">
                <Trophy size={70} className="shrink-0" />
                <p className="font-semibold text-[18px] leading-tight text-center md:text-left">
                  Satisfação Garantida
                </p>
              </div>

              {/* Privacidade Protegida */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 min-w-[180px]">
                <ShieldCheck size={70} className="shrink-0" />
                <p className="font-semibold text-[18px] leading-tight text-center md:text-left">
                  Privacidade Protegida
                </p>
              </div>

              {/* 7 Dias de Garantia */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 min-w-[180px]">
                <CheckCircle size={70} className="shrink-0" />
                <p className="font-semibold text-[18px] leading-tight text-center md:text-left">
                  7 Dias de Garantia
                </p>
              </div>

            </div>

          </div>
        </div>
        {/* CTA FINAL */}
        <div className="mt-8 w-full flex justify-center">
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