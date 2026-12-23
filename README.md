# Micaela Skinco

Sitio web profesional y moderno para una cosmetóloga, diseñado como página de presentación y captación de consultas. La interfaz combina una estética suave y delicada con una estructura clara orientada a mostrar servicios, beneficios, proceso de atención y opciones de contacto.

> Proyecto de demostración creado como base para una futura web profesional. El diseño, los enlaces y la información visible pueden personalizarse para el negocio real.

---

## Vista previa

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

---

## Características

- Diseño responsive para dispositivos móviles, tablets y escritorio
- Navegación fija con menú adaptable para pantallas pequeñas
- Secciones informativas de presentación, servicios y beneficios
- Tarjetas de tratamientos con duración e inclusiones
- Preguntas frecuentes con componentes accesibles
- Animaciones suaves con Framer Motion
- Integración visual con WhatsApp, Instagram y correo electrónico
- Metadatos SEO y datos estructurados con Schema.org
- Sitemap y archivo `robots.txt`
- Tipografía moderna administrada por `next/font`

---

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| [Next.js 15](https://nextjs.org/) | Framework React y renderizado |
| [React 19](https://react.dev/) | Construcción de interfaces |
| [TypeScript](https://www.typescriptlang.org/) | Tipado estático |
| [Tailwind CSS](https://tailwindcss.com/) | Sistema de estilos responsivos |
| [Framer Motion](https://www.framer.com/motion/) | Animaciones de interfaz |
| [Lucide React](https://lucide.dev/) | Iconografía |
| [Radix UI](https://www.radix-ui.com/) | Componentes accesibles |
| pnpm | Gestión de paquetes |

---

## Instalación local

Requisitos recomendados:

- Node.js 20 o superior
- pnpm 9 o superior

### 1. Clonar el repositorio

```bash
git clone https://github.com/Molly2605/mica-skinco.git
cd mica-skinco
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Iniciar el entorno de desarrollo

```bash
pnpm dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

---

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo |
| `pnpm build` | Genera una versión optimizada de producción |
| `pnpm start` | Ejecuta la compilación de producción |
| `pnpm lint` | Ejecuta el análisis de código |

---

## Estructura del proyecto

```text
mica-skinco/
├── app/
│   ├── layout.tsx       # Layout global y metadatos SEO
│   ├── page.tsx         # Ensamblado de todas las secciones
│   ├── globals.css      # Estilos globales
│   ├── robots.ts        # Configuración para robots de búsqueda
│   └── sitemap.ts       # Mapa del sitio
├── components/
│   ├── layout/          # Navbar y footer
│   ├── sections/        # Secciones de la landing page
│   └── ui/              # Componentes reutilizables
├── lib/
│   └── utils.ts         # Utilidades compartidas
├── types/
│   └── index.ts         # Tipos TypeScript
├── next.config.ts       # Configuración de Next.js
└── tailwind.config.ts   # Paleta y tema visual
```

---

## Personalización

Antes de publicar el sitio, revisar y actualizar los datos reales en los siguientes archivos:

- [app/layout.tsx](./app/layout.tsx): título, descripción, dominio y metadatos sociales.
- [app/page.tsx](./app/page.tsx): nombre del negocio y datos estructurados.
- [components/layout/navbar.tsx](./components/layout/navbar.tsx): navegación y enlace de WhatsApp.
- [components/layout/footer.tsx](./components/layout/footer.tsx): ubicación, email e Instagram.
- [components/sections/hero.tsx](./components/sections/hero.tsx): mensaje principal e imagen destacada.
- [components/sections/services.tsx](./components/sections/services.tsx): tratamientos, duración e inclusiones.
- [tailwind.config.ts](./tailwind.config.ts): colores y estilos visuales.

### Datos de demostración

En la versión actual hay enlaces e información provisionales:

- Número de WhatsApp: `5491100000000`
- Instagram: `https://instagram.com/`
- Correo: `hola@micaelaskinco.com`
- Dominio esperado: `https://micaelaskinco.com`

Reemplazar estos valores por los datos definitivos antes de desplegar.

---

## Optimización SEO

El proyecto incluye una configuración inicial para motores de búsqueda:

- Título y descripción por defecto
- Open Graph y Twitter Cards
- Idioma configurado en español argentino
- `robots.txt` y `sitemap.xml`
- Datos estructurados de negocio de estética
- Nombres descriptivos en imágenes y elementos interactivos

Después de contratar el dominio, reemplazar `https://micaelaskinco.com` por la URL definitiva y registrar el sitio en Google Search Console.

---

## Producción

Para generar y probar una compilación:

```bash
pnpm build
pnpm start
```

La aplicación puede desplegarse en Vercel, Netlify u otro proveedor compatible con Next.js.

---

## Próximos pasos recomendados

- Reemplazar imágenes y datos ficticios
- Conectar el WhatsApp real
- Incorporar redes sociales oficiales
- Agregar ubicación, horarios y mapa
- Incorporar formulario de reservas o integración con agenda
- Definir favicon e imagen de vista previa social
- Configurar variables de entorno si se agregan servicios externos
- Revisar precios y textos antes de publicar

---

## Licencia

Proyecto privado. Todos los derechos reservados.
