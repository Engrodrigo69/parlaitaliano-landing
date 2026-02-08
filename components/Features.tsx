export default function Features() {
  return (
    <section
      id="sobre"
      className="w-full py-24 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Título */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Por que aprender italiano com a gente?
          </h2>

          <p className="mt-4 text-gray-600">
            Uma metodologia moderna, prática e focada em resultados reais.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="p-8 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl mb-4">🇮🇹</div>
            <h3 className="text-xl font-semibold text-gray-900">
              Conteúdo atualizado
            </h3>
            <p className="mt-2 text-gray-600">
              Aulas e materiais sempre alinhados ao uso real do idioma.
            </p>
          </div>

          <div className="p-8 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="text-xl font-semibold text-gray-900">
              Prática de conversação
            </h3>
            <p className="mt-2 text-gray-600">
              Exercícios focados em fala e compreensão auditiva.
            </p>
          </div>

          <div className="p-8 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900">
              Metodologia eficiente
            </h3>
            <p className="mt-2 text-gray-600">
              Aprenda no seu ritmo com uma estrutura clara e objetiva.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}