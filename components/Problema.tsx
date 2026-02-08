import { Repeat, UserRound, ListChecks } from "lucide-react";
import { inter } from "@/app/fonts";

export default function Problema() {
  return (
    <section className="w-full min-h-screen bg-[#B91C1C] text-white flex items-center px-6 py-12 overflow-hidden">
      <div className="max-w-[1250px] mx-auto w-full">

        {/* Título */}
        <h2
          className={`${inter.className} font-black text-[30px] leading-[36px] md:text-[46px] md:leading-[52px] text-center drop-shadow-[0_4px_6px_rgba(0,0,0,0.25)]`}
        >
          O problema de aprender Italiano da forma errada...
        </h2>

        {/* Subtítulo */}
        <p className="mt-4 text-[17px] md:text-[19px] leading-relaxed text-center max-w-[780px] mx-auto text-[#FFECEC] font-semibold">
          Você já deve ter percebido: aprender italiano pode ser muito mais frustrante do que deveria.
        </p>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="rounded-3xl p-7 text-center flex flex-col items-center border border-white/20 bg-[#7A0F0F]/40 backdrop-blur-xl shadow-[0_14px_28px_rgba(0,0,0,0.25)] hover:scale-[1.03] transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-gradient-to-br from-white/25 to-white/10 shadow-inner">
              <Repeat className="w-8 h-8 text-white" strokeWidth={1.6} />
            </div>
            <h3 className="text-[19px] md:text-[20px] font-bold mb-2">Cursos tradicionais</h3>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-[#FDECEC] max-w-[260px] font-medium">
              São longos, caros e cheios de teoria que você nunca vai usar. Aulas inteiras sobre gramática
              que parecem não ter fim, enquanto você continua sem conseguir pedir um café com segurança.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-3xl p-7 text-center flex flex-col items-center border border-white/20 bg-[#7A0F0F]/40 backdrop-blur-xl shadow-[0_14px_28px_rgba(0,0,0,0.25)] hover:scale-[1.03] transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-gradient-to-br from-white/25 to-white/10 shadow-inner">
              <UserRound className="w-8 h-8 text-white" strokeWidth={1.6} />
            </div>
            <h3 className="text-[19px] md:text-[20px] font-bold mb-2">Estudar sozinho</h3>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-[#FDECEC] max-w-[260px] font-medium">
              Parece uma boa ideia no começo, mas logo vem a desmotivação. Sem alguém para guiar, você perde
              o ritmo, se distrai e sente que está andando em círculos.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl p-7 text-center flex flex-col items-center border border-white/20 bg-[#7A0F0F]/40 backdrop-blur-xl shadow-[0_14px_28px_rgba(0,0,0,0.25)] hover:scale-[1.03] transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-gradient-to-br from-white/25 to-white/10 shadow-inner">
              <ListChecks className="w-8 h-8 text-white" strokeWidth={1.6} />
            </div>
            <h3 className="text-[19px] md:text-[20px] font-bold mb-2">Decorar listas de palavras</h3>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-[#FDECEC] max-w-[260px] font-medium">
              Pode até funcionar por alguns dias... mas na hora de usar, nada vem à cabeça. Fica aquela
              sensação de estar sempre travado, como se o italiano fosse um muro impossível de ultrapassar.
            </p>
          </div>

        </div>

        {/* Texto final */}
        <p className="mt-10 text-[17px] md:text-[19px] leading-relaxed text-[#FFECEC] max-w-[780px] mx-auto text-center font-semibold">
          E o pior: <strong>sem um método claro e estruturado</strong>, o sonho de falar italiano vai ficando cada vez mais distante.
          A cada ano que passa, você perde oportunidades de estudar, trabalhar ou até viver na Itália.
        </p>

        <p className="mt-3 text-[17px] md:text-[19px] leading-relaxed text-[#FFECEC] max-w-[780px] mx-auto text-center font-semibold">
          <strong>Resultado?</strong> você gasta tempo, dinheiro e energia... e mesmo assim não sente que evoluiu.
        </p>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <a
            href="#cta"
            className="px-10 py-4 md:px-14 md:py-5 rounded-md text-[18px] md:text-[20px] font-bold tracking-wide text-white border-2 border-[#B91C1C] text-center transition-transform hover:scale-[1.05]"
            style={{
              background: "linear-gradient(180deg, #577E62 0%, #2C4138 100%)",
              boxShadow:
                "0 0 10px rgba(255, 255, 255, 0.12), 0 0 18px rgba(87, 126, 98, 0.32), inset 0 0 6px rgba(255, 255, 255, 0.10)"
            }}
          >
            QUERO ENTRAR NA IMERSÃO
          </a>
        </div>

      </div>
    </section>
  );
}