// Simulación de base de datos
const products = [
  {
    id: "1",
    title: "Remera Negra",
    description: "Remera de algodón, cómoda y moderna.",
    price: 12000,
    stock: 10,
    category: "remeras",
    image: "/img/remeras/remera1.jpg",
  },
  {
    id: "2",
    title: "Remera Blanca",
    description: "Remera clásica blanca, ideal para todo.",
    price: 11000,
    stock: 8,
    category: "remeras",
    image: "/img/remeras/remera2.jpg",
  },
  {
    id: "3",
    title: "Pantalón Jeans",
    description: "Jeans azul, corte regular.",
    price: 25000,
    stock: 5,
    category: "pantalones",
    image: "/img/pantalones/pantalon1.jpg",
  },
  {
    id: "4",
    title: "Zapatillas Urbanas",
    description: "Zapatillas urbanas para uso diario.",
    price: 45000,
    stock: 6,
    category: "zapatillas",
    image: "/img/zapatillas/zapatilla1.jpg",
  },
];

// Helpers para evitar “producto no encontrado” por tipos distintos
const normalizeId = (v) => String(v ?? "").trim();

export const getProducts = () =>
  new Promise((resolve) => setTimeout(() => resolve(products), 300));

export const getProductsByCategory = (categoryId) =>
  new Promise((resolve) =>
    setTimeout(() => {
      const cat = String(categoryId ?? "")
        .trim()
        .toLowerCase();
      resolve(products.filter((p) => String(p.category).toLowerCase() === cat));
    }, 300)
  );

export const getProductById = (id) =>
  new Promise((resolve) =>
    setTimeout(() => {
      const target = normalizeId(id);
      resolve(products.find((p) => normalizeId(p.id) === target));
    }, 300)
  );
