Pulse & Code ⚡️
Plataforma web moderna y arquitectura de operaciones para consultora de Growth & Tech Ops. Este proyecto fusiona interfaces visuales de alto impacto con integraciones de backend y Headless CMS.

🚀 Tecnologías (Tech Stack)
Este proyecto está construido con una arquitectura moderna orientada al rendimiento y la escalabilidad:

Frontend: Next.js (React) con App Router.
Estilos: Tailwind CSS para diseño utilitario y responsivo.
Animaciones: Framer Motion para efectos de Scroll Reveal e interacciones fluidas.
Base de Datos / CMS: Sanity.io (Headless CMS incrustado en la ruta /studio).
🏗️ Arquitectura del Proyecto
El ecosistema técnico de la agencia se divide en tres capas operativas:

Fase 1 (Presencia Digital): Renderizado estático (SSG) e híbrido mediante Next.js para tiempos de carga ultrarrápidos y optimización SEO técnica.
Fase 2 (Automatización): Preparación de endpoints (formularios de contacto) para futura integración con webhooks y flujos de n8n en servidor VPS.
Fase 3 (Ingeniería Backend): Estructura base escalable para futuras integraciones de APIs transaccionales y bases de datos relacionales (PostgreSQL/MySQL).
💻 Instalación y Desarrollo Local
Si estás clonando este repositorio en una nueva máquina (como una notebook), sigue estos pasos para levantar el entorno de desarrollo:

1. Clonar el repositorio
```bash git clone https://github.com/DanteMVargas/pulse-and-code.git cd pulse-and-code ```

2. Instalar dependencias
Asegúrate de tener Node.js instalado y ejecuta: ```bash npm install ```

3. Levantar el servidor local
```bash npm run dev ```

Una vez que el servidor esté corriendo, puedes ver el resultado en tu navegador:

Sitio Web: http://localhost:3000
Panel de Administración (CMS): http://localhost:3000/studio
📁 Estructura Principal de Carpetas
/app: Contiene las rutas principales de Next.js (como page.tsx).
/components: Componentes reutilizables de React (ej. ScrollReveal.tsx).
/public: Archivos estáticos como imágenes y logos.
/sanity: Configuración y esquemas de datos para el panel de control de Sanity.
