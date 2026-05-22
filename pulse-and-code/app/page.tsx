// app/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

// Definición de datos para proyectos
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link?: string;
}

const projects: Project[] = [
  { id: 1, title: "Campaña Local - Redes", category: "Social Media", image: "/project1.jpg" },
  { id: 2, title: "Plataforma E-commerce", category: "Desarrollo Web", image: "/project2.jpg", link: "#" },
  { id: 3, title: "Branding Corporativo", category: "Diseño UI", image: "/project3.jpg" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans overflow-x-hidden">
      
{/* 1. NAVBAR */}
      <nav className="w-full px-6 py-6 flex justify-between items-center max-w-7xl mx-auto shadow-lg shadow-gray-500/20 bg-white/70 backdrop-blur-sm">
        
          {/* LOGO RESTAURADO */}
          <Link href="#hero" className="flex items-center gap-2 font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity">
            <div className="bg-[#1A1A1A] text-[#B9FF66] w-8 h-8 flex items-center justify-center rounded-lg text-lg">
              ★
            </div>
            Pulse&Code
          </Link>
       

        {/* Menú de Escritorio */}
        <div className="hidden md:flex gap-8 items-center text-sm font-medium uppercase tracking-widest text-gray-500">
          <Link href="#hero" className="hover:text-black">Inicio</Link>
          <Link href="#proyectos" className="hover:text-black">Proyectos</Link>
          <Link href="#servicios" className="hover:text-black">Servicios</Link>
          <Link href="#contacto" className="hover:text-black">Contacto</Link>
        </div>
        
        {/* Selector de idioma */}
        <button className="text-sm font-bold bg-gray-200 px-4 py-2 rounded-full hover:bg-gray-300 transition-colors">
          ES / EN
        </button>
      </nav>

      {/* 2. HERO SECTION */}
      <section id="hero" className="relative w-full max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center justify-between min-h-[80vh]">
        <div className="w-full md:w-1/2 mt-12 md:mt-0 z-10">
          <ScrollReveal direction="right">
            <h1 className="text-6xl md:text-8xl font-bold leading-none tracking-tighter mb-6">Growth & <br /> Tech Ops.</h1>
            <p className="text-lg text-gray-600 max-w-md mb-8">Fusión de diseño visual que atrae y arquitecturas backend que automatizan.</p>
          </ScrollReveal>
        </div>
        <div className="w-full md:w-1/2 relative flex justify-center">
          <ScrollReveal direction="left">
            <div className="relative w-[280px] md:w-[400px] h-[450px] overflow-hidden rounded-2xl shadow-2xl">
              <Image src="/image_5ca10f.jpg" alt="Team" fill className="object-cover" priority />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. PROYECTOS */}
      <section id="proyectos" className="w-full py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">Portafolio</h2>
            <h3 className="text-4xl md:text-6xl font-bold mb-16 tracking-tighter">Proyectos Seleccionados</h3>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {projects.map((project, index) => (
              <ScrollReveal key={project.id} direction="up" delay={index * 0.2}>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100 border border-gray-200">
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10" />
                    {/* Reemplaza src con el nombre exacto de tus imágenes */}
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-mono text-sm">[Imagen: {project.image}]</div>
                  </div>
                  <div className="mt-6">
                    <p className="text-xs font-bold text-[#EBB434] uppercase tracking-widest mb-2">{project.category}</p>
                    <h4 className="text-2xl font-bold tracking-tight">{project.title}</h4>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICIOS (Escalera de Valor) */}
      <section id="servicios" className="w-full py-32 px-6 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tighter">Nuestra Escalera de Valor</h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="border border-gray-800 bg-[#242424] p-10 rounded-3xl hover:border-gray-500 transition-colors h-full">
                <span className="text-[#B9FF66] font-mono text-sm tracking-widest">FASE 01</span>
                <h3 className="text-2xl font-bold mt-6 mb-4">Presencia Digital Rápida</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Sitios institucionales y Landing Pages de alto impacto visual sin código. Tu escaparate al mundo digital configurado de forma segura.</p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="up" delay={0.3}>
              <div className="border border-gray-800 bg-[#242424] p-10 rounded-3xl hover:border-gray-500 transition-colors h-full">
                <span className="text-[#EBB434] font-mono text-sm tracking-widest">FASE 02</span>
                <h3 className="text-2xl font-bold mt-6 mb-4">Automatización Operativa</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Embudos automatizados e integración de sistemas. Cuando un usuario interactúa, la tecnología gestiona la operación 24/7 en segundo plano.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.5}>
              <div className="border border-gray-800 bg-[#242424] p-10 rounded-3xl hover:border-gray-500 transition-colors h-full">
                <span className="text-blue-400 font-mono text-sm tracking-widest">FASE 03</span>
                <h3 className="text-2xl font-bold mt-6 mb-4">Ingeniería a Medida</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Desarrollo de APIs transaccionales, sincronización de inventarios locales y arquitectura de software escalable.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.5}>
              <div className="border border-gray-800 bg-[#242424] p-10 rounded-3xl hover:border-gray-500 transition-colors h-full">
                <span className="text-blue-400 font-mono text-sm tracking-widest">FASE 03</span>
                <h3 className="text-2xl font-bold mt-6 mb-4">Ingeniería a Medida</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Desarrollo de APIs transaccionales, sincronización de inventarios locales y arquitectura de software escalable.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.5}>
              <div className="border border-gray-800 bg-[#242424] p-10 rounded-3xl hover:border-gray-500 transition-colors h-full">
                <span className="text-blue-400 font-mono text-sm tracking-widest">FASE 03</span>
                <h3 className="text-2xl font-bold mt-6 mb-4">Ingeniería a Medida</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Desarrollo de APIs transaccionales, sincronización de inventarios locales y arquitectura de software escalable.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.5}>
              <div className="border border-gray-800 bg-[#242424] p-10 rounded-3xl hover:border-gray-500 transition-colors h-full">
                <span className="text-blue-400 font-mono text-sm tracking-widest">FASE 03</span>
                <h3 className="text-2xl font-bold mt-6 mb-4">Ingeniería a Medida</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Desarrollo de APIs transaccionales, sincronización de inventarios locales y arquitectura de software escalable.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. CONTACTO */}
      <section id="contacto" className="w-full py-32 px-6 bg-[#F8F9FA]">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter">¿Listo para crecer?</h2>
              <p className="text-gray-600">Déjanos tus datos y te contactaremos para evaluar tu proyecto.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <form className="flex flex-col gap-8 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
              
              {/* Campo Nombre */}
              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Nombre completo</label>
                <input 
                  type="text" 
                  placeholder="Ej. Juan Pérez" 
                  className="w-full p-4 bg-transparent border-b-2 border-gray-200 outline-none focus:border-[#EBB434] transition-colors" 
                />
              </div>

              {/* Campo Email */}
              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Correo Electrónico</label>
                <input 
                  type="email" 
                  placeholder="hola@ejemplo.com" 
                  className="w-full p-4 bg-transparent border-b-2 border-gray-200 outline-none focus:border-[#EBB434] transition-colors" 
                />
              </div>

              {/* Campo Mensaje */}
              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">¿Cómo podemos ayudarte?</label>
                <textarea 
                  placeholder="Desarrollo web, automatización, etc..." 
                  rows={4} 
                  className="w-full p-4 bg-transparent border-b-2 border-gray-200 outline-none focus:border-[#EBB434] transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="button" 
                className="bg-[#1A1A1A] text-white px-8 py-5 rounded-xl font-bold uppercase tracking-widest hover:bg-[#EBB434] hover:text-black transition-colors w-full md:w-auto self-end mt-4"
              >
                Enviar Solicitud
              </button>
            </form>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}