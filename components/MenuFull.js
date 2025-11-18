function MenuFull() {
  try {
    const categories = [
      {
        id: 'burritos',
        name: 'Burritos',
        items: [
          { name: 'Burrito Clásico', price: '$8.99', description: 'Carne, frijoles, arroz y queso', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400' },
          { name: 'Burrito Vegetariano', price: '$9.99', description: 'Verduras frescas y guacamole', image: 'https://images.unsplash.com/photo-1574343635105-4cf2ea136b8b?w=400' },
          { name: 'Burrito Supremo', price: '$12.99', description: 'Doble carne con extras', image: 'https://images.unsplash.com/photo-1641409371743-38eca0fb8d4f?w=400' }
        ]
      },
      {
        id: 'hamburguesas',
        name: 'Hamburguesas',
        items: [
          { name: 'Hamburguesa Clásica', price: '$10.99', description: 'Carne de res, lechuga y tomate', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
          { name: 'Hamburguesa BBQ', price: '$11.99', description: 'Con salsa BBQ y cebolla caramelizada', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400' },
          { name: 'Hamburguesa Premium', price: '$12.99', description: 'Doble carne con queso especial', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400' }
        ]
      },
      {
        id: 'bebidas',
        name: 'Bebidas',
        items: [
          { name: 'Refresco', price: '$2.99', description: 'Varias opciones disponibles', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400' },
          { name: 'Agua Natural', price: '$1.99', description: 'Agua purificada', image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400' },
          { name: 'Jugos Naturales', price: '$3.99', description: 'Frescos y deliciosos', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400' }
        ]
      }
    ];

    return (
      <section className="py-20 px-4" data-name="menu-full" data-file="components/MenuFull.js">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-16">Menú Completo</h1>
          
          {categories.map((category) => (
            <div key={category.id} id={category.id} className="mb-20">
              <h2 className="text-4xl font-bold mb-8 text-[var(--primary-color)]">{category.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, index) => (
                  <div key={index} className="glass-card rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group">
                    <div className="relative h-56 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                      <p className="text-[var(--text-secondary)] mb-4">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-[var(--accent-color)]">{item.price}</span>
                        <button className="bg-[var(--secondary-color)] text-[var(--text-primary)] px-4 py-2 rounded-lg font-semibold hover:bg-[var(--accent-color)] hover:text-white transition-all">
                          Ordenar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  } catch (error) {
    console.error('MenuFull component error:', error);
    return null;
  }
}