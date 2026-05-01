// components/ScrollReveal.tsx
"use client"; // Le indica a Next.js que este código se ejecuta en el navegador

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

// Definimos qué parámetros puede recibir nuestro componente
interface ScrollRevealProps {
  children: ReactNode; // El contenido que vamos a animar (textos, imágenes, etc.)
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'; // Desde dónde entra el elemento
  delay?: number; // Tiempo de espera antes de la animación
}

export default function ScrollReveal({ 
  children, 
  direction = 'up', 
  delay = 0 
}: ScrollRevealProps) {
  
  // Configuramos las posiciones iniciales según la dirección elegida
  const directions = {
    up: { y: 50, x: 0 },
    down: { y: -50, x: 0 },
    left: { x: 50, y: 0 },
    right: { x: -50, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, // Inicia invisible
        ...directions[direction] // Inicia desplazado según la dirección
      }}
      whileInView={{ 
        opacity: 1, // Se vuelve visible
        x: 0, y: 0 // Regresa a su posición original
      }}
      viewport={{ once: true, margin: "-100px" }} // once: true asegura que la animación suceda solo la primera vez que pasas por ahí
      transition={{ 
        duration: 0.7, // Cuánto dura la animación
        delay: delay, 
        ease: "easeOut" // Un efecto de frenado suave al terminar
      }}
    >
      {children}
    </motion.div>
  );
}