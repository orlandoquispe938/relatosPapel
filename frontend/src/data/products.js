const images = import.meta.glob('./ima/*.PNG', { eager: true });

const getImage = (id) => {
  const imgPath = `./ima/${id}.PNG`;
  return images[imgPath]?.default || `https://via.placeholder.com/200x300?text=Libro+${id}`;
};

const rawProducts = [
  {
    id: 1,
    title: "El QuijoteEEE",
    author: "Miguel de Cervantes",
    price: 15.00,
    image: getImage(1),
    rating: 4.5,
    description: "Una de las obras más importantes de la literatura española.",
    categoryId: 2,
    type: "PHYSICAL",
    stock: 50,
    reviews: [
      { id: 1, user: "Juan", rating: 5, comment: "Excelente libro." },
      { id: 2, user: "Ana", rating: 4, comment: "Muy bueno." }
    ]
  },
  {
    id: 2,
    title: "Cien años de soledad",
    author: "Gabriel García Márquez",
    price: 25.00,
    image: getImage(2),
    rating: 4.8,
    description: "Novela realista mágica.",
    categoryId: 3,
    type: "PHYSICAL",
    stock: 30,
    reviews: [
      { id: 3, user: "Pedro", rating: 5, comment: "Obra maestra." }
    ]
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    price: 45.00,
    image: getImage(3),
    rating: 4.6,
    description: "Distopía clásica.",
    categoryId: 4,
    type: "DIGITAL",
    stock: 0,
    reviews: []
  },
  {
    id: 4,
    title: "Orgullo y Prejuicio",
    author: "Jane Austen",
    price: 65.00,
    image: getImage(4),
    rating: 4.7,
    description: "Romance clásico.",
    categoryId: 2,
    type: "PHYSICAL",
    stock: 20,
    reviews: []
  },
  {
    id: 5,
    title: "El Principito",
    author: "Antoine de Saint-Exupéry",
    price: 75.00,
    image: getImage(5),
    rating: 4.9,
    description: "Historia filosófica para niños y adultos.",
    categoryId: 2,
    type: "PHYSICAL",
    stock: 40,
    reviews: []
  },
  {
    id: 6,
    title: "Harry Potter y la Piedra Filosofal",
    author: "J.K. Rowling",
    price: 85.00,
    image: getImage(6),
    rating: 4.8,
    description: "El inicio de la saga mágica.",
    categoryId: 7,
    type: "PHYSICAL",
    stock: 25,
    reviews: []
  }
];

export const products = rawProducts;

export const categories = [
  { id: 1, name: "Todos" },
  { id: 2, name: "Clásicos" },
  { id: 3, name: "Literatura Latinoamericana" },
  { id: 4, name: "Ciencia Ficción" },
  { id: 5, name: "Romance" },
  { id: 6, name: "Infantil" },
  { id: 7, name: "Fantasía" }
];

export const featuredProducts = products.slice(0, 3);

export const newReleases = products.slice(1, 4);