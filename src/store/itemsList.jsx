// src/store/itemsList.js
import { createContext, useState } from "react";

export const ItemList = createContext();

export const ItemProvider = ({ children }) => {
  const items = [
    {
      id: "001",
      image: "/img/1.jpg",
      company: "Carlton London",
      category: "women",
      item_name: "Rhodium-Plated CZ Floral Studs",
      original_price: 1045,
      current_price: 606,
      discount_percentage: 42,
      return_time: 14,
      rating: {
        stars: 4.5,
        count: 140,
      },
    },
    {
      id: "002",
      image: "/img/2.jpg",
      company: "CUKOO",
      category: "women",
      item_name: "Women Padded Halter Neck Swimming Dress",
      original_price: 2599,
      current_price: 1507,
      discount_percentage: 42,
      return_time: 14,
      rating: {
        stars: 4.3,
        count: 24,
      },
    },
    {
      id: "003",
      image: "/img/3.jpg",
      category: "women",
      company: "NUEVOSDAMAS",
      item_name: "Women Red & White Printed A-Line Knee-Length Skirts",
      original_price: 1599,
      current_price: 495,
      discount_percentage: 69,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.1,
        count: 249,
      },
    },
    {
      id: "004",
      image: "/img/4.jpg",
      category: "men",
      company: "ADIDAS",
      item_name: "Indian Cricket ODI Jersey",
      original_price: 999,
      current_price: 999,
      discount_percentage: 0,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 5.0,
        count: 10,
      },
    },
    {
      id: "005",
      category: "men",
      image: "/img/5.jpg",
      company: "Roadster",
      item_name: "Pure Cotton T-shirt",
      original_price: 1399,
      current_price: 489,
      discount_percentage: 65,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 3500,
      },
    },
    {
      id: "006",
      category: "men",
      image: "/img/6.jpg",
      company: "Nike",
      item_name: "Men ReactX Running Shoes",
      original_price: 14995,
      current_price: 14995,
      discount_percentage: 0,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 0.0,
        count: 0,
      },
    },
    {
      id: "007",
      category: "men",
      image: "/img/7.jpg",
      company: "The Indian Garage Co",
      item_name: "Men Slim Fit Regular Shorts",
      original_price: 1599,
      current_price: 639,
      discount_percentage: 60,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 388,
      },
    },
    {
      id: "008",
      category: "men",
      image: "/img/8.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "009",
      category: "men",
      image: "/img/9.jpg",
      company: "The Indian Garage Co",
      item_name: "Men Slim Fit Regular Shorts",
      original_price: 1599,
      current_price: 639,
      discount_percentage: 60,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 388,
      },
    },
    {
      id: "010",
      category: "kids",
      image: "/img/15.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "011",
      category: "kids",
      image: "/img/16.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "012",
      category: "kids",
      image: "/img/14.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "013",
      category: "beauty",
      image: "/img/17.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "014",
      category: "beauty",
      image: "/img/18.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "015",
      category: "beauty",
      image: "/img/19.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "016",
      category: "beauty",
      image: "/img/20.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "017",
      category: "genz",
      image: "/img/21.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "018",
      category: "genz",
      image: "/img/22.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
    {
      id: "019",
      category: "genz",
      image: "/img/23.jpg",
      company: "Nivea",
      item_name: "Men Fresh Deodrant 150ml",
      original_price: 285,
      current_price: 142,
      discount_percentage: 50,
      return_time: 14,
      delivery_date: "26-jul-2025",
      rating: {
        stars: 4.2,
        count: 5200,
      },
    },
  ];

  //  Bag (Cart) state
  const [bagItems, setBagItems] = useState([]);

  //  Add to bag
const addToBag = (item) => {
  setBagItems((prev) => {
    // Check if item already exists
    const existingItem = prev.find((i) => i.id === item.id);

    if (existingItem) {
      // If it exists, increase quantity
      return prev.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    } else {
      // If it's new, add with quantity 1
      return [{ ...item, quantity: 1 }, ...prev];
    }
  });
};


  // ➖ Remove from bag
  const removeFromBag = (id) => {
    setBagItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <ItemList.Provider value={{ items, bagItems, addToBag, removeFromBag }}>
      {children}
    </ItemList.Provider>
  );
};
