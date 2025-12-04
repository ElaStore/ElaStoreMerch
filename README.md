# CHAWK BAZAR - E-commerce

Proyecto de e-commerce desarrollado en React con arquitectura Screaming Architecture (organización por features).

## 🚀 Características

- ✅ Catálogo de productos con filtros por categoría
- ✅ Carrito de compras funcional
- ✅ Generación y descarga de factura en PDF
- ✅ Arquitectura limpia y escalable
- ✅ Diseño responsive y moderno

## 📁 Estructura del Proyecto

```
src/
├── features/              # Features organizadas por dominio
│   ├── products/         # Feature de productos
│   │   ├── components/   # Componentes de productos
│   │   └── data/         # Datos de productos
│   ├── cart/             # Feature de carrito
│   │   ├── components/   # Componentes del carrito
│   │   └── context/      # Context API del carrito
│   └── invoice/          # Feature de facturación
│       └── services/     # Servicio de generación de PDF
├── shared/               # Componentes compartidos
│   └── components/       # Componentes reutilizables
└── App.jsx               # Componente principal
```

## 🛠️ Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Agregar imágenes del catálogo:
   - Coloca las imágenes en `public/images/camisas/` (camisa1.jpg a camisa5.jpg)
   - Coloca las imágenes en `public/images/pantalones/` (pantalon1.jpg a pantalon5.jpg)
   - Coloca las imágenes en `public/images/maquillaje/` (maquillaje1.jpg a maquillaje5.jpg)

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

4. Abrir en el navegador:
   - La aplicación estará disponible en `http://localhost:3000`

## 📦 Dependencias Principales

- **React 18** - Biblioteca de UI
- **React Router DOM** - Enrutamiento
- **jsPDF** - Generación de PDFs
- **Vite** - Build tool y dev server

## 🎨 Categorías de Productos

- **Camisas**: 5 productos
- **Pantalones**: 5 productos
- **Maquillaje**: 5 productos

## 💡 Funcionalidades

### Catálogo de Productos
- Visualización de todos los productos
- Filtrado por categoría
- Agregar productos al carrito

### Carrito de Compras
- Ver productos agregados
- Modificar cantidades
- Eliminar productos
- Ver total de la compra

### Factura PDF
- Generación automática de factura
- Descarga del PDF al completar compra
- Información detallada de productos y totales

## 📝 Notas

- Si las imágenes no están disponibles, se mostrará un placeholder automáticamente
- Los precios son de ejemplo y pueden ser modificados en `src/features/products/data/productsData.js`
- La factura se genera automáticamente al hacer clic en "Descargar Factura PDF"

## 🏗️ Arquitectura

Este proyecto utiliza **Screaming Architecture**, donde el código se organiza por features/dominios en lugar de por capas técnicas. Esto facilita:

- Escalabilidad
- Mantenibilidad
- Separación de responsabilidades
- Facilidad para encontrar código relacionado

