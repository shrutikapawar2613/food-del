const images = import.meta.glob('./*.png', { eager: true });

export const assets = {};

for (const path in images) {
  const key = path.replace('./', '').replace('.png', '');
  assets[key] = images[path].default;
}

// ================= MENU LIST =================
export const menu_list = [
  { menu_name: "Salad", menu_image: assets.menu_1 },
  { menu_name: "Rolls", menu_image: assets.menu_2 },
  { menu_name: "Desserts", menu_image: assets.menu_3 },
  { menu_name: "Sandwich", menu_image: assets.menu_4 },
  { menu_name: "Cake", menu_image: assets.menu_5 },
  { menu_name: "Pure Veg", menu_image: assets.menu_6 },
  { menu_name: "Pasta", menu_image: assets.menu_7 },
  { menu_name: "Noodles", menu_image: assets.menu_8 },
];

// ================= FOOD LIST =================
export const food_list = [
  { _id: "1", name: "Greek Salad", image: assets.food_1, price: 120, description: "Fresh healthy greek salad", category: "Salad" },
  { _id: "2", name: "Veg Salad", image: assets.food_2, price: 110, description: "Mixed veggie salad", category: "Salad" },
  { _id: "3", name: "Chicken Salad", image: assets.food_3, price: 180, description: "Protein rich salad", category: "Salad" },
  { _id: "4", name: "Paneer Rolls", image: assets.food_4, price: 160, description: "Crispy paneer rolls", category: "Rolls" },
  { _id: "5", name: "Veg Rolls", image: assets.food_5, price: 140, description: "Stuffed veg rolls", category: "Rolls" },
  { _id: "6", name: "Spring Rolls", image: assets.food_6, price: 150, description: "Chinese spring rolls", category: "Rolls" },
  { _id: "7", name: "Chocolate Cake", image: assets.food_7, price: 220, description: "Rich chocolate cake", category: "Cake" },
  { _id: "8", name: "Cup Cake", image: assets.food_8, price: 180, description: "Soft sweet cupcake", category: "Cake" },
  { _id: "9", name: "Fruit Cake", image: assets.food_9, price: 200, description: "Fresh fruit cake", category: "Cake" },
  { _id: "10", name: "Veg Sandwich", image: assets.food_10, price: 130, description: "Loaded veg sandwich", category: "Sandwich" },
  { _id: "11", name: "Grill Sandwich", image: assets.food_11, price: 150, description: "Grilled cheese sandwich", category: "Sandwich" },
  { _id: "12", name: "Club Sandwich", image: assets.food_12, price: 170, description: "Triple layer sandwich", category: "Sandwich" },
  { _id: "13", name: "Pasta Alfredo", image: assets.food_13, price: 210, description: "Creamy alfredo pasta", category: "Pasta" },
  { _id: "14", name: "Red Sauce Pasta", image: assets.food_14, price: 200, description: "Tangy tomato pasta", category: "Pasta" },
  { _id: "15", name: "White Sauce Pasta", image: assets.food_15, price: 220, description: "Cheesy white sauce pasta", category: "Pasta" },
  { _id: "16", name: "Veg Noodles", image: assets.food_16, price: 170, description: "Hot veg noodles", category: "Noodles" },
  { _id: "17", name: "Hakka Noodles", image: assets.food_17, price: 180, description: "Chinese hakka noodles", category: "Noodles" },
  { _id: "18", name: "Spicy Noodles", image: assets.food_18, price: 190, description: "Spicy chili noodles", category: "Noodles" },
  { _id: "19", name: "Ice Cream", image: assets.food_19, price: 120, description: "Cold ice cream scoop", category: "Desserts" },
  { _id: "20", name: "Brownie", image: assets.food_20, price: 160, description: "Chocolate brownie", category: "Desserts" },
  { _id: "21", name: "Pastry", image: assets.food_21, price: 150, description: "Soft cream pastry", category: "Desserts" },
  { _id: "22", name: "Veg Thali", image: assets.food_22, price: 250, description: "Complete veg meal", category: "Pure Veg" },
  { _id: "23", name: "Paneer Thali", image: assets.food_23, price: 280, description: "Paneer special thali", category: "Pure Veg" },
  { _id: "24", name: "Dal Rice", image: assets.food_24, price: 200, description: "Comfort dal rice", category: "Pure Veg" },
  { _id: "25", name: "Special Salad", image: assets.food_25, price: 140, description: "Healthy mixed salad", category: "Salad" },
  { _id: "26", name: "Cheese Rolls", image: assets.food_26, price: 170, description: "Cheesy rolls", category: "Rolls" },
  { _id: "27", name: "Veg Pasta", image: assets.food_27, price: 210, description: "Italian veg pasta", category: "Pasta" },
  { _id: "28", name: "Masala Noodles", image: assets.food_28, price: 180, description: "Indian style noodles", category: "Noodles" },
  { _id: "29", name: "Paneer Sandwich", image: assets.food_29, price: 160, description: "Paneer stuffed sandwich", category: "Sandwich" },
  { _id: "30", name: "Choco Cake", image: assets.food_30, price: 230, description: "Chocolate delight cake", category: "Cake" },
  { _id: "31", name: "Fruit Dessert", image: assets.food_31, price: 170, description: "Fresh fruit dessert", category: "Desserts" },
  { _id: "32", name: "Veg Platter", image: assets.food_32, price: 260, description: "Mixed veg platter", category: "Pure Veg" },
];

export const url = 'http://localhost:4000';
