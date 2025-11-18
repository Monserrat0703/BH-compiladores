function MenuPreview() {
  try {
    const menuItems = [
      { id: 1, name: 'Burrito Clásico', price: '$8.99', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400', category: 'Burritos' },
      { id: 2, name: 'Hamburguesa Premium', price: '$12.99', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', category: 'Hamburguesas' },
      { id: 3, name: 'Burrito Vegetariano', price: '$9.99', image: 'https://images.unsplash.com/photo-1574343635105-4cf2ea136b8b?w=400', category: 'Burritos' },
      { id: 4, name: 'Hamburguesa BBQ', price: '$11.99', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400', category: 'Hamburguesas' }
    ];

    return (
      <section className="py-20 px-4" data-name="menu-preview" data-file="components/MenuPreview.js">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestro Menú</h2>
            <p className="text-xl text-[var(--text-secondary)]">Descubre nuestras especialidades</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuItems.map((item) => (
              <div key={item.id} className="glass-card rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-[var(--accent-color)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-2xl font-bold text-[var(--primary-color)]">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a href="menu.html" className="btn-primary inline-block">Ver Menú Completo</a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('MenuPreview component error:', error);
    return null;
  }
}