# Mi E-Commerce (React + Vite + Firestore)

Single Page Application (SPA) de e-commerce creada con React + Vite, usando React Router para navegación y Firestore para productos y órdenes.

## Requisitos
- Node.js + npm

## Instalación
```bash
npm install
```

## Desarrollo
```bash
npm run dev
```

## Firebase (Firestore)
Crear un archivo `.env` en la raíz con:

```bash
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

En Firestore:
- Colección `products` con documentos que tengan: `title` (string), `description` (string), `price` (number), `stock` (number), `category` (string)
- La colección `orders` se crea automáticamente al confirmar compra.
