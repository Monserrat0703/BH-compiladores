function ContactSection() {
  try {
    const locations = [
      { name: 'Sucursal Centro', address: 'Av. Principal 123, Centro', phone: '+52 55 1234 5678', whatsapp: '525512345678' },
      { name: 'Sucursal Norte', address: 'Blvd. Norte 456, Zona Norte', phone: '+52 55 8765 4321', whatsapp: '525587654321' }
    ];

    return (
      <section className="py-20 px-4" data-name="contact" data-file="components/ContactSection.js">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-16">Contáctanos</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="glass-card rounded-xl p-8">
              <h2 className="text-3xl font-bold mb-6 text-[var(--primary-color)]">Información General</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                    <div className="icon-phone text-xl text-[var(--primary-color)]"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Teléfono Principal</h3>
                    <p className="text-[var(--text-secondary)]">+52 55 1234 5678</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                    <div className="icon-mail text-xl text-[var(--primary-color)]"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <p className="text-[var(--text-secondary)]">contacto@bhrestaurante.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                    <div className="icon-truck text-xl text-[var(--primary-color)]"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Pedidos a Domicilio</h3>
                    <p className="text-[var(--text-secondary)]">WhatsApp: +52 55 9999 8888</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-lg mb-4">Síguenos en Redes Sociales</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center hover:bg-pink-200 transition-all">
                    <div className="icon-instagram text-xl text-pink-600"></div>
                  </a>
                  <a href="#" className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center hover:bg-blue-200 transition-all">
                    <div className="icon-facebook text-xl text-blue-600"></div>
                  </a>
                  <a href="#" className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-all">
                    <div className="icon-twitter text-xl text-gray-800"></div>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="glass-card rounded-xl p-8">
              <h2 className="text-3xl font-bold mb-6 text-[var(--primary-color)]">Nuestras Sucursales</h2>
              
              {locations.map((location, index) => (
                <div key={index} className="mb-6 pb-6 border-b border-gray-200 last:border-0">
                  <h3 className="font-semibold text-xl mb-3">{location.name}</h3>
                  <div className="space-y-2">
                    <p className="flex items-center text-[var(--text-secondary)]">
                      <div className="icon-map-pin text-sm mr-2"></div>
                      {location.address}
                    </p>
                    <p className="flex items-center text-[var(--text-secondary)]">
                      <div className="icon-phone text-sm mr-2"></div>
                      {location.phone}
                    </p>
                    <a href={`https://wa.me/${location.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-green-600 hover:text-green-700 font-medium">
                      <div className="icon-message-circle text-sm mr-2"></div>
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-card rounded-xl overflow-hidden">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.892!2d-99.1332!3d19.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzU3LjQiTiA5OcKwMDcnNTkuNSJX!5e0!3m2!1ses!2smx!4v1234567890" width="100%" height="450" style={{border:0}} allowFullScreen="" loading="lazy"></iframe>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('ContactSection error:', error);
    return null;
  }
}