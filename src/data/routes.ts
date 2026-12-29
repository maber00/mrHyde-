// Rutas de las secciones por idioma. Fuente única para menú, pie, 404,
// datos estructurados y hreflang.
export const routes = {
  es: {
    home: "/", work: "/portafolio/", services: "/servicios/", approach: "/enfoque/",
    security: "/seguridad-y-derechos-produccion-ia/", team: "/equipo/", contact: "/contacto/",
  },
  en: {
    home: "/en/", work: "/en/portfolio/", services: "/en/services/", approach: "/en/approach/",
    security: "/en/ai-production-security-and-rights/", team: "/en/team/", contact: "/en/contact/",
  },
} as const;
