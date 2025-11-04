import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
// Asegurate que tu src/index.css tenga el @import 'tailwindcss';

function App() {
  return (
    // Usamos la fuente 'sans' definida en tu config como fuente principal
    <div className="font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        {/* Aquí podrías agregar más secciones como Contacto, Proyectos, etc. */}
      </main>
      <footer className="bg-duhvia-azul text-duhvia-claro text-center p-4 mt-10">
        <p>&copy; {new Date().getFullYear()} Duhvia. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;