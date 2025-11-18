function Footer() {
  try {
    return (
      <footer className="bg-[var(--primary-color)] text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">BH</h3>
              <p className="text-gray-200">Burritos y Hamburguesas de calidad premium</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2">
                <li><a href="index.html" className="hover:text-[var(--secondary-color)] transition-colors">Inicio</a></li>
                <li><a href="menu.html" className="hover:text-[var(--secondary-color)] transition-colors">Menú</a></li>
                <li><a href="blog.html" className="hover:text-[var(--secondary-color)] transition-colors">Blog</a></li>
                <li><a href="contacto.html" className="hover:text-[var(--secondary-color)] transition-colors">Contacto</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all">
                  <div className="icon-instagram text-xl"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all">
                  <div className="icon-facebook text-xl"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all">
                  <div className="icon-twitter text-xl"></div>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white border-opacity-20 pt-8 text-center">
            <p>&copy; 2025 BH Restaurante. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}