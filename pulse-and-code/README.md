This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Pulse & Code ⚡️

Plataforma web moderna y arquitectura de operaciones para consultora de Growth & Tech Ops. Este proyecto fusiona interfaces visuales de alto impacto con integraciones de backend y Headless CMS.

## 🚀 Tecnologías (Tech Stack)

Este proyecto está construido con una arquitectura moderna orientada al rendimiento y la escalabilidad:

*   **Frontend:** [Next.js](https://nextjs.org/) (React) con App Router.
*   **Estilos:** [Tailwind CSS](https://tailwindcss.com/) para diseño utilitario y responsivo.
*   **Animaciones:** [Framer Motion](https://www.framer.com/motion/) para efectos de *Scroll Reveal* e interacciones fluidas.
*   **Base de Datos / CMS:** [Sanity.io](https://www.sanity.io/) (Headless CMS incrustado en la ruta `/studio`).

## 🏗️ Arquitectura del Proyecto

El ecosistema técnico de la agencia se divide en tres capas operativas:

1.  **Fase 1 (Presencia Digital):** Renderizado estático (SSG) e híbrido mediante Next.js para tiempos de carga ultrarrápidos y optimización SEO técnica.
2.  **Fase 2 (Automatización):** Preparación de endpoints (formularios de contacto) para futura integración con webhooks y flujos de n8n en servidor VPS.
3.  **Fase 3 (Ingeniería Backend):** Estructura base escalable para futuras integraciones de APIs transaccionales y bases de datos relacionales (PostgreSQL/MySQL).

## 💻 Instalación y Desarrollo Local

Si estás clonando este repositorio en una nueva máquina (como una notebook), sigue estos pasos para levantar el entorno de desarrollo:

### 1. Clonar el repositorio
\`\`\`bash
git clone https://github.com/TuUsuario/pulse-and-code.git
cd pulse-and-code
\`\`\`

### 2. Instalar dependencias
Asegúrate de tener [Node.js](https://nodejs.org/) instalado y ejecuta:
\`\`\`bash
npm install
\`\`\`

### 3. Levantar el servidor local
\`\`\`bash
npm run dev
\`\`\`

Una vez que el servidor esté corriendo, puedes ver el resultado en tu navegador:
*   **Sitio Web:** [http://localhost:3000](http://localhost:3000)
*   **Panel de Administración (CMS):** [http://localhost:3000/studio](http://localhost:3000/studio)

## 📁 Estructura Principal de Carpetas

*   `/app`: Contiene las rutas principales de Next.js (como `page.tsx`).
*   `/components`: Componentes reutilizables de React (ej. `ScrollReveal.tsx`).
*   `/public`: Archivos estáticos como imágenes y logos.
*   `/sanity`: Configuración y esquemas de datos para el panel de control de Sanity.