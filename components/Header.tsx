export default function Header() {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
        
        {/* Logo */}
        <div className="text-2xl font-bold">
          Parla Italiano
        </div>

        {/* Menu */}
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#inicio" className="hover:text-blue-600 transition-colors">Início</a>
          <a href="#sobre" className="hover:text-blue-600 transition-colors">Sobre</a>
          <a href="#cursos" className="hover:text-blue-600 transition-colors">Cursos</a>
          <a href="#contato" className="hover:text-blue-600 transition-colors">Contato</a>
        </nav>

        {/* Botão */}
        <a
          href="#cta"
          className="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
        >
          Começar agora
        </a>

        {/* Menu mobile (placeholder) */}
        <button className="md:hidden">
          <span className="text-2xl">☰</span>
        </button>

      </div>
    </header>
  );
}