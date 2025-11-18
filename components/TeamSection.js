function TeamSection() {
  try {
    const teamMembers = [
      { name: 'Carlos Martínez', role: 'Chef Ejecutivo', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400', description: 'Experto en cocina internacional' },
      { name: 'Ana López', role: 'Gerente General', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', description: 'Administración y atención al cliente' },
      { name: 'Miguel Torres', role: 'Sous Chef', image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400', description: 'Especialista en parrilla' },
      { name: 'Laura Ramírez', role: 'Jefa de Cocina', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400', description: 'Creadora de nuestras recetas especiales' },
      { name: 'Roberto Sánchez', role: 'Barista', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', description: 'Experto en bebidas y cócteles' }
    ];

    return (
      <section className="py-20 px-4" data-name="team-section" data-file="components/TeamSection.js">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4">Nuestro Equipo</h1>
            <p className="text-xl text-[var(--text-secondary)]">Conoce a las personas que hacen posible BH</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="glass-card rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group">
                <div className="relative h-80 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-[var(--secondary-color)] font-semibold">{member.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[var(--text-secondary)]">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('TeamSection component error:', error);
    return null;
  }
}