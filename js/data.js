// Menu data — edit items here; the page rebuilds itself.
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=300&q=75`;

const menuItems = [
  { name: "Éclat Flat White",   cat: "coffee", price: "₹260", img: U("1447933601403-0c6688de566e"), desc: "Double ristretto, silky milk, Coorg blend." },
  { name: "Guji Pour-over",     cat: "coffee", price: "₹340", img: U("1514432324607-a09d9b4aefdd"), desc: "Ethiopian single origin. Floral, bright, tea-like." },
  { name: "Saffron Cortado",    cat: "coffee", price: "₹290", img: U("1495474472287-4d71bcdd2085"), desc: "Espresso cut with warm milk and a thread of saffron." },
  { name: "Slow Cold Brew",     cat: "tea",    price: "₹280", img: U("1461023058943-07fcbe16d735"), desc: "Steeped 18 hours, served over one large ice cube." },
  { name: "Ceremonial Matcha",  cat: "tea",    price: "₹320", img: U("1515823064-d6e0c04616a7"), desc: "Whisked to order with oat or whole milk." },
  { name: "Rose Cardamom Chai", cat: "tea",    price: "₹220", img: U("1571934811356-5cc061b6821f"), desc: "Assam leaf, crushed cardamom, rose petals." },
  { name: "Butter Croissant",   cat: "bakes",  price: "₹190", img: U("1555507036-ab1f4038808a"), desc: "Seventy-two layers, baked at dawn." },
  { name: "Almond Croissant",   cat: "bakes",  price: "₹240", img: U("1509440159596-0249088772ff"), desc: "Frangipane-filled, toasted flaked almonds." },
  { name: "Lemon Tart",         cat: "bakes",  price: "₹260", img: U("1578985545062-69928b1d9587"), desc: "Crisp shell, tart curd, torched meringue." }
];

const galleryFallback = "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=70";
