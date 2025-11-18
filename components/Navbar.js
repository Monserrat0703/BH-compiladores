function Navbar() {
  try {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [searchOpen, setSearchOpen] = React.useState(false);

    const handleMenuClick = () => {
      window.location.href = 'menu.html';
    };

    return (
      <nav className="bg-[var(--primary-color)] shadow-lg sticky top-0 z-50" data-name="navbar" data-file="components/Navbar.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-8">
              <a href="index.html" className="text-3xl font-bold text-white">BH</a>
              
              <div className="hidden md:flex space-x-6">
                <a href="index.html" className="text-white hover:text-[var(--secondary-color)] transition-colors duration-300 font-medium">Inicio</a>
                <div className="relative" onMouseEnter={() => setMenuOpen(true)} onMouseLeave={() => setMenuOpen(false)}>
                  <button onClick={handleMenuClick} className="text-white hover:text-[var(--secondary-color)] transition-colors duration-300 font-medium flex items-center">
                    Menú
                    <div className="icon-chevron-down text-sm ml-1"></div>
                  </button>
                  <div className={`absolute bg-white rounded-lg shadow-xl mt-2 py-2 w-48 transition-all duration-200 ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                    <a href="menu.html" className="block px-4 py-2 hover:bg-[var(--neutral-color)] transition-colors">Ver Menú Completo</a>
                    <a href="menu.html#burritos" className="block px-4 py-2 hover:bg-[var(--neutral-color)] transition-colors">Burritos</a>
                    <a href="menu.html#hamburguesas" className="block px-4 py-2 hover:bg-[var(--neutral-color)] transition-colors">Hamburguesas</a>
                    <a href="menu.html#bebidas" className="block px-4 py-2 hover:bg-[var(--neutral-color)] transition-colors">Bebidas</a>
                  </div>
                </div>
                <a href="blog.html" className="text-white hover:text-[var(--secondary-color)] transition-colors duration-300 font-medium">Blog</a>
                <a href="contacto.html" className="text-white hover:text-[var(--secondary-color)] transition-colors duration-300 font-medium">Contacto</a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-white hover:text-[var(--secondary-color)] transition-colors">
                <div className="icon-search text-xl"></div>
              </button>
              <a href="#login" className="hidden md:flex items-center space-x-2 text-white hover:text-[var(--secondary-color)] transition-colors">
                <div className="icon-user text-xl"></div>
                <span className="font-medium">Iniciar sesión</span>
              </a>
            </div>
          </div>
        </div>
        
        {searchOpen && (
          <div className="bg-white border-t border-gray-200 py-4 px-4">
            <div className="max-w-7xl mx-auto">
              <input type="text" placeholder="Buscar en el menú..." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]" />
            </div>
          </div>
        )}
      </nav>
    );
  } catch (error) {
    console.error('Navbar component error:', error);
    return null;
  }
}