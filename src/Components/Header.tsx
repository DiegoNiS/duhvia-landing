export default function Header() {
  return (
    <header className="bg-duhvia-azul text-duhvia-claro p-4 shadow-lg">
      <nav className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-serif font-bold text-white">
          Duhvia
        </h1>
        <div className="space-x-4">
          <a href="#inicio" className="hover:text-duhvia-acento transition">Inicio</a>
          <a href="#nosotros" className="hover:text-duhvia-acento transition">Nosotros</a>
          <a href="#contacto" className="hover:text-duhvia-acento transition">Contacto</a>
        </div>
      </nav>
    </header>
  );
}