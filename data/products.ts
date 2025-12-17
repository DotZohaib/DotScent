export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: "men" | "women" | "unisex";
  description: string;
  volume: string;
  featured?: boolean;
}

export const products: Product[] = [
  // Men's Collection
  {
    id: 1,
    name: "Noir Homme",
    price: 12500,
    image: "/images/perfume1.jpg",
    category: "men",
    description:
      "A bold and sophisticated scent with notes of leather, tobacco, and sandalwood.",
    volume: "50ml",
    featured: true,
  },
  {
    id: 2,
    name: "Royal Oud",
    price: 15000,
    image: "/images/perfume2.jpg",
    category: "unisex",
    description:
      "Luxurious oud blended with amber and spices for the modern gentleman.",
    volume: "50ml",
    featured: true,
  },
  {
    id: 3,
    name: "Empire",
    price: 11000,
    image: "/images/perfume3.jpg",
    category: "men",
    description:
      "Fresh citrus opening with woody undertones, perfect for day wear.",
    volume: "50ml",
  },
  {
    id: 4,
    name: "Sultan",
    price: 13500,
    image: "/images/perfume4.jpg",
    category: "men",
    description: "Rich oriental fragrance with patchouli and musk.",
    volume: "50ml",
  },

  // Women's Collection
  {
    id: 5,
    name: "Rose Lumière",
    price: 13000,
    image: "/images/perfume5.jpg",
    category: "women",
    description: "Elegant rose essence with vanilla and jasmine undertones.",
    volume: "50ml",
    featured: true,
  },
  {
    id: 6,
    name: "Divine Femme",
    price: 14500,
    image: "/images/perfume6.jpg",
    category: "women",
    description: "A captivating blend of white florals and sweet amber.",
    volume: "50ml",
  },
  {
    id: 7,
    name: "Velvet Bloom",
    price: 12000,
    image: "/images/perfume7.jpg",
    category: "women",
    description: "Soft peony and magnolia with a hint of bergamot.",
    volume: "50ml",
  },
  {
    id: 8,
    name: "Mystique",
    price: 16000,
    image: "/images/perfume8.jpg",
    category: "women",
    description: "Mysterious and alluring with black orchid and truffle.",
    volume: "50ml",
  },

  // Unisex Collection
  {
    id: 9,
    name: "Essence Pure",
    price: 11500,
    image: "/images/perfume9.jpg",
    category: "unisex",
    description: "Clean and refreshing with notes of bergamot and white tea.",
    volume: "50ml",
  },
  {
    id: 10,
    name: "Amber Noir",
    price: 13000,
    image: "/images/perfume10.jpg",
    category: "unisex",
    description: "Warm amber and incense create a timeless fragrance.",
    volume: "50ml",
  },
  {
    id: 11,
    name: "Celestial",
    price: 14000,
    image: "/images/perfume11.jpg",
    category: "unisex",
    description: "Ethereal blend of lavender, cedar, and vanilla.",
    volume: "50ml",
  },
  {
    id: 12,
    name: "Zen Garden",
    price: 10500,
    image: "/images/perfume12.jpg",
    category: "unisex",
    description: "Peaceful and harmonious with green tea and lotus.",
    volume: "50ml",
  },
];

export const featuredProducts = products.filter((p) => p.featured);
