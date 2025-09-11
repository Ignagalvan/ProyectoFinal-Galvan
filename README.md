TechStore – E-commerce con React y Firebase

Este es el Proyecto Final del curso de React JS. Se trata de una Single Page Application (SPA) de una tienda online de productos tecnológicos, desarrollada con React, utilizando React Router, Context API, y Firebase Firestore como base de datos.

 Funcionalidades:

 Vista de productos por categoría

 Detalle individual de cada producto

 Selector de cantidad (ItemCount)

 Carrito de compras con Context

 Checkout con formulario de comprador

 Generación y guardado de orden en Firebase

 Integración con Firestore (sin mocks locales)


Tecnologías utilizadas:

React

React Router DOM

Context API

Firebase v9+ (modular)

Firestore

Vite como bundler

CSS Modules / CSS custom

Estructura del proyecto:
src/
├── components/
│   ├── cart/
│   ├── checkout/
│   ├── footer/
│   ├── header/
│   ├── main/
├── context/
│   └── CartContext.jsx
├── firebase/
│   └── firebaseConfig.js
├── App.jsx
└── index.jsx

🛠️ Configuración de Firebase

Se utilizó Firebase para almacenar los productos y las órdenes de compra.

 Colecciones creadas en Firestore:

products → contiene todos los productos (id, name, description, price, category, image)

orders → se guarda cada compra con datos del comprador, carrito y total