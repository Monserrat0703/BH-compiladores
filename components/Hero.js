function Hero() {
  try {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    
    const slides = [
      { id: 1, title: 'Burritos Deliciosos', subtitle: 'Hechos con ingredientes frescos', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1200' },
      { id: 2, title: 'Hamburguesas Gourmet', subtitle: 'Sabor incomparable', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200' },
      { id: 3, title: 'Menú del Día', subtitle: 'Especiales todos los días', image: 'https://images.unsplash.com/photo-1460306855393-0410f61241c7?w=1200' }
    ];

    React.useEffect(() => {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(timer);
    }, []);

    return (
      <section className="relative h-screen overflow-hidden" data-name="hero" data-file="components/Hero.js">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url(${slide.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="relative h-full flex items-center justify-center text-center px-4">
              <div className="glass-card p-8 rounded-2xl max-w-2xl">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">{slide.title}</h1>
                <p className="text-xl md:text-2xl text-white mb-8">{slide.subtitle}</p>
                <button className="btn-primary">Ver Menú</button>
              </div>
            </div>
          </div>
        ))}
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-[var(--secondary-color)] w-8' : 'bg-white bg-opacity-50'}`}
            />
          ))}
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}