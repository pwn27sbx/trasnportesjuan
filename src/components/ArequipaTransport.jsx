import React, { useState, useEffect, useRef } from 'react';
import {
  Menu, X, MapPin, CarFront, Plane, Users, MessageCircle, Send, Compass, ArrowRight
} from 'lucide-react';

const CustomStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700&display=swap');

    body {
      font-family: 'Inter', sans-serif;
      background-color: #FAFAFA; /* Blanco humo super limpio */
      color: #171717;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    html {
      scroll-behavior: smooth;
    }

    /* Ocultar barra de scroll para un look más limpio */
    ::-webkit-scrollbar {
      width: 6px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: #E5E7EB;
      border-radius: 10px;
    }

    .no-scrollbar::-webkit-scrollbar { display: none; }

    /* Animaciones de entrada de texto */
    .slide-up-enter {
      opacity: 0;
      transform: translateY(40px);
    }
    .slide-up-active {
      opacity: 1;
      transform: translateY(0);
      transition: opacity 800ms ease-out, transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Forma curva dinámica del fondo */
    .blob-bg {
      border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
    }
  `}} />
);

const servicesData = [
  {
    id: 'turismo',
    title: 'Turismo',
    subtitle: 'EXPERIENCIA DE AUTOR',
    desc: 'Descubra el Monasterio de Santa Catalina y la majestuosa Ruta del Sillar en vehículos de alta gama. Un viaje sensorial por la Ciudad Blanca diseñado para cautivar.',
    bgColor: '#E8DED1',
    image1: '/public/img/vertical1.jpg',
    image2: '/public/img/horizontal1.webp',
    icon: <MapPin className="w-5 h-5" />
  },
  {
    id: 'privado',
    title: 'Privado',
    subtitle: 'DISCRECIÓN TOTAL',
    desc: 'Servicio ejecutivo para altos mandos. Disfrute de conectividad, privacidad y choferes con entrenamiento avanzado mientras se desplaza por los distritos financieros.',
    bgColor: '#D1D5DB',
    image1: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=800&auto=format&fit=crop',
    icon: <CarFront className="w-5 h-5" />
  },
  {
    id: 'aeropuerto',
    title: 'Aeropuerto',
    subtitle: 'SIN ESPERAS',
    desc: 'Su llegada al aeropuerto Rodríguez Ballón debe ser impecable. Monitoreo de vuelos en tiempo real y recepción personalizada justo en la puerta de salida.',
    bgColor: '#D0E1E9',
    image1: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop',
    image2: '/public/img/horizontal3.png', // IMAGEN CORREGIDA Y VERIFICADA
    icon: <Plane className="w-5 h-5" />
  },
  {
    id: 'corporativo',
    title: 'Personal',
    subtitle: 'LOGÍSTICA EFICIENTE',
    desc: 'Flota moderna de sprinters y minivans para empresas y convenciones. Garantizamos la puntualidad y seguridad de su equipo en cada trayecto.',
    bgColor: '#C5D0D3',
    image1: '/public/img/vertical4.jpg',
    image2: '/public/img/horizontal4.jpg',
    icon: <Users className="w-5 h-5" />
  }
];

const Button = ({ children, onClick, className = '', variant = 'dark' }) => {
  const isLight = variant === 'light';

  return (
    <button
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide rounded-full overflow-hidden transition-transform hover:scale-105 duration-500 ${
        isLight ? 'bg-white text-black shadow-lg' : 'bg-[#171717] text-white'
      } ${className}`}
    >
      <div className={`absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
        isLight ? 'bg-black' : 'bg-gradient-to-r from-neutral-800 to-black'
      }`}></div>
      <span className={`relative z-10 flex items-center gap-2 transition-colors duration-500 ${
        isLight ? 'group-hover:text-white' : ''
      }`}>
        {children}
      </span>
    </button>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 lg:px-16 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <Compass className={`h-6 w-6 transition-transform duration-700 group-hover:rotate-45 ${isScrolled ? 'text-neutral-900' : 'text-neutral-900'}`} />
          <span className="font-bold text-lg tracking-[0.2em] uppercase">AQPremium</span>
        </div>

        <div className="hidden md:flex space-x-12 items-center">
          {['Servicios', 'Diferencia', 'Contacto'].map((item) => (
            <button
              key={item}
              onClick={() => document.getElementById(item.toLowerCase()).scrollIntoView({behavior: 'smooth'})}
              className="text-xs uppercase tracking-[0.15em] font-medium text-neutral-500 hover:text-black transition-colors relative after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-[1px] after:bg-black hover:after:w-full after:transition-all after:duration-300"
            >
              {item}
            </button>
          ))}
          {/* Menu button removed as requested */}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-[#FAFAFA] overflow-hidden pt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#E8DED1] rounded-full blur-[120px] opacity-40 animate-pulse pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 lg:px-16 w-full relative z-10 flex flex-col items-center text-center">
        <div className="overflow-hidden mb-6">
          <div className="text-neutral-500 uppercase tracking-[0.3em] text-xs font-semibold slide-up-active">
            Movilidad de Alta Gama
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-light text-neutral-900 mb-8 leading-[1.05] tracking-tighter">
          <span className="block slide-up-active" style={{transitionDelay: '100ms'}}>Exclusividad en</span>
          <span className="block font-medium slide-up-active" style={{transitionDelay: '200ms'}}>cada trayecto.</span>
        </h1>

        <p className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto mb-12 font-light slide-up-active" style={{transitionDelay: '300ms'}}>
          Redefinimos el transporte en Arequipa. Confort absoluto, diseño vanguardista y un servicio diseñado para los estándares más exigentes.
        </p>

        <div className="slide-up-active" style={{transitionDelay: '400ms'}}>
          <Button onClick={() => document.getElementById('servicios').scrollIntoView({behavior: 'smooth'})}>
            Descubrir Servicios <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

const InteractiveServices = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const { top, height } = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      let scrollPercent = -top / (height - windowHeight);
      scrollPercent = Math.max(0, Math.min(1, scrollPercent));

      let index = Math.round(scrollPercent * (servicesData.length - 1));
      setActiveIndex(index);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const activeService = servicesData[activeIndex];

  return (
    <section id="servicios" ref={containerRef} className="relative h-[400vh] bg-[#FAFAFA]">

      <div
        className="sticky top-0 h-screen w-full flex flex-col md:flex-row overflow-hidden"
        onMouseMove={handleMouseMove}
      >

        {/* IZQUIERDA: Textos */}
        <div className="w-full md:w-[45%] h-full flex flex-col justify-center px-8 md:pl-24 lg:pl-32 relative z-20">
          <div className="relative h-[400px] flex flex-col justify-center">

            {servicesData.map((srv, idx) => (
              <div
                key={srv.id}
                className={`absolute inset-0 flex flex-col justify-center transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                  idx === activeIndex
                    ? 'opacity-100 translate-y-0 visible'
                    : idx < activeIndex
                      ? 'opacity-0 -translate-y-20 invisible'
                      : 'opacity-0 translate-y-20 invisible'
                }`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px] bg-neutral-900"></div>
                  <span className="text-neutral-900 uppercase tracking-[0.2em] text-xs font-bold flex items-center gap-2">
                    {srv.icon} {srv.subtitle}
                  </span>
                </div>

                <h2 className="text-6xl md:text-8xl font-light text-neutral-900 mb-8 tracking-tighter leading-none">
                  {srv.title}
                </h2>

                <p className="text-lg text-neutral-500 max-w-md mb-12 font-light leading-relaxed">
                  {srv.desc}
                </p>

                <div>
                  <Button onClick={() => document.getElementById('contacto').scrollIntoView({behavior: 'smooth'})}>
                    Cotizar Servicio
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-16 flex gap-4">
            {servicesData.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  idx === activeIndex ? 'bg-neutral-900 scale-150' : 'bg-neutral-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* DERECHA: Elementos Visuales y Diseño Editorial */}
        <div className="hidden md:block w-[55%] h-full relative overflow-hidden">

          <div
            className="absolute inset-0 w-[150%] h-[150%] -top-[25%] -left-[10%] blob-bg opacity-40 mix-blend-multiply"
            style={{
              backgroundColor: activeService.bgColor,
              transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px) rotate(${activeIndex * 45}deg)`
            }}
          />

          {/* Contenedor centralizado para las imágenes */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {servicesData.map((srv, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;

              return (
                <div key={srv.id} className="absolute inset-0 flex items-center justify-center">

                  {/* IMAGEN PRINCIPAL (Enorme y vertical) */}
                  <div
                    className={`absolute transition-all duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
                      isActive
                        ? 'opacity-100 scale-100 translate-y-0'
                        : isPast
                          ? 'opacity-0 scale-95 -translate-y-40'
                          : 'opacity-0 scale-95 translate-y-40'
                    }`}
                    style={{ zIndex: 10 }}
                  >
                    {/* Tamaños dinámicos vw/vh para que se vea masivo e imponente en cualquier pantalla */}
                    <div
                      className="w-[30vw] max-w-[480px] aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl relative translate-x-12"
                      style={{
                        transform: isActive ? `translate(${mousePos.x * -1}px, ${mousePos.y * -1}px)` : 'none',
                        transition: 'transform 0.15s ease-out'
                      }}
                    >
                      <img src={srv.image1} alt={srv.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/10"></div>
                    </div>
                  </div>

                  {/* IMAGEN SECUNDARIA (Superpuesta hacia la izquierda, uniendo texto e imagen) */}
                  <div
                    className={`absolute transition-all duration-[1500ms] ease-[cubic-bezier(0.25,1,0.5,1)] delay-100 ${
                      isActive
                        ? 'opacity-100 translate-y-0'
                        : isPast
                          ? 'opacity-0 -translate-y-32'
                          : 'opacity-0 translate-y-32'
                    }`}
                    style={{ zIndex: 20 }}
                  >
                    <div
                      className="w-[18vw] max-w-[280px] aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-[8px] border-[#FAFAFA] -translate-x-[15vw] translate-y-[15vh]"
                      style={{
                        transform: isActive ? `translate(${mousePos.x * 1.5}px, ${mousePos.y * 1.5}px)` : 'none',
                        transition: 'transform 0.15s ease-out'
                      }}
                    >
                      <img src={srv.image2} alt={`${srv.title} detail`} className="w-full h-full object-cover" />
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

const Difference = () => {
  return (
    <section id="diferencia" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-light text-neutral-900 mb-8 leading-tight tracking-tight">
              Diseñado para quienes <br/>no aceptan <span className="font-semibold">compromisos.</span>
            </h2>
            <p className="text-neutral-500 font-light text-lg mb-8 leading-relaxed">
              No somos un servicio de taxi. Somos arquitectos de movilidad. Cada vehículo es auditado semanalmente, y nuestro equipo de Concierge está a su disposición 24/7.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Conectividad Premium', desc: 'Wi-Fi de alta velocidad y cargadores en cada asiento.' },
                { title: 'Protocolo Cero Estrés', desc: 'Nosotros esperamos. Cancelaciones sin cargo hasta 1h antes.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center flex-shrink-0 text-neutral-900">
                    {i === 0 ? <Compass className="w-5 h-5"/> : <CarFront className="w-5 h-5"/>}
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-900">{item.title}</h4>
                    <p className="text-sm text-neutral-500 font-light mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[600px] rounded-[3rem] overflow-hidden bg-neutral-100">
            <img
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
              alt="Interior de lujo"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const SmartChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Bienvenido a AQPremium. Soy su asesor de movilidad. ¿En qué puedo asistirle hoy?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { text: input, sender: 'user' }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [...prev, {
        text: "He registrado su consulta. Para brindarle un servicio totalmente personalizado, le conectaré con nuestro Concierge por WhatsApp.",
        sender: 'bot',
        isAction: true
      }]);
      setIsTyping(false);
    }, 1500);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/51999999999?text=Hola,%20deseo%20coordinar%20un%20servicio.', '_blank');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#171717] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform duration-300 z-50 group"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-28 right-8 w-[360px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden z-50 flex flex-col border border-neutral-100 animate-in slide-in-from-bottom-5 fade-in duration-300">

          <div className="bg-[#FAFAFA] p-6 border-b border-neutral-100 flex items-center gap-4">
            <div className="w-10 h-10 bg-neutral-200 rounded-full flex items-center justify-center font-bold text-neutral-900 text-sm">
              AQ
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 text-sm tracking-wide">Concierge Virtual</h4>
              <p className="text-xs text-neutral-500 flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
              </p>
            </div>
          </div>

          <div className="h-[350px] p-6 overflow-y-auto bg-white flex flex-col gap-4 no-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-sm font-light leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#171717] text-white self-end rounded-br-sm'
                  : 'bg-[#F3F4F6] text-neutral-900 self-start rounded-bl-sm'
              }`}>
                {msg.text}
                {msg.isAction && (
                  <button
                    onClick={openWhatsApp}
                    className="mt-4 w-full bg-white text-black border border-neutral-200 font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-neutral-50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> Abrir WhatsApp
                  </button>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="bg-[#F3F4F6] self-start rounded-2xl rounded-bl-sm px-5 py-4 flex gap-1.5">
                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{animationDelay:'0.1s'}}></span>
                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{animationDelay:'0.2s'}}></span>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-neutral-100 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escriba aquí..."
              className="flex-1 bg-[#FAFAFA] text-neutral-900 rounded-full px-5 py-3 text-sm font-light focus:outline-none focus:ring-1 focus:ring-neutral-200"
            />
            <button
              onClick={handleSend}
              className="w-12 h-12 bg-[#171717] text-white rounded-full flex items-center justify-center hover:bg-black transition-colors"
            >
              <Send className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

const Footer = () => (
  <footer id="contacto" className="bg-[#171717] pt-24 pb-12 rounded-t-[3rem] mt-[-2rem] relative z-20">
    <div className="max-w-7xl mx-auto px-8 lg:px-16 text-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div>
          <span className="font-bold text-xl tracking-[0.2em] uppercase block mb-6">AQPremium</span>
          <p className="text-neutral-400 text-sm font-light leading-relaxed max-w-xs">
            Exclusividad y confort en las rutas de Arequipa. Transporte diseñado para no dejar ningún detalle al azar.
          </p>
        </div>
        <div>
           <h4 className="text-xs uppercase tracking-widest font-semibold mb-6 text-neutral-300">Contacto</h4>
           <ul className="space-y-4 text-sm text-neutral-400 font-light">
             <li>contacto@aqpremium.com</li>
             <li>+51 900 000 000</li>
             <li>Arequipa, Perú</li>
           </ul>
        </div>
        <div>
          <Button variant="light" onClick={() => window.open('https://wa.me/51999999999', '_blank')} className="w-full shadow-lg">
            Reserva Directa
          </Button>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 flex justify-between text-xs font-light text-neutral-500">
        <p>© 2024 AQPremium.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">Privacidad</a>
          <a href="#" className="hover:text-white">Términos</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function ArequipaTransport() {
  return (
    <div className="antialiased selection:bg-neutral-200 selection:text-black">
      <CustomStyles />
      <Navbar />
      <main>
        <Hero />
        <InteractiveServices />
        <Difference />
      </main>
      <Footer />
      <SmartChatBot />
    </div>
  );
}
