import appetizersImg from "@/assets/indian-appetizers.jpg";
import butterChickenImg from "@/assets/butter-chicken.jpg";
import biryaniImg from "@/assets/biryani.jpg";
import palakPaneerImg from "@/assets/palak-paneer.jpg";
import tandooriImg from "@/assets/tandoori-chicken.jpg";
import dessertsImg from "@/assets/indian-desserts.jpg";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
}

export const menuCategories = [
  "All",
  "Appetizers",
  "Main Courses",
  "Desserts",
  "Beverages"
];

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Vegetable Samosa",
    description: "Crispy pastry filled with spiced potatoes, peas, and aromatic Indian spices",
    price: "199",
    image: appetizersImg,
    category: "Appetizers",
    isVegetarian: true,
  },
  {
    id: 2,
    name: "Paneer Tikka",
    description: "Grilled cottage cheese marinated in tandoori spices with bell peppers",
    price: "349",
    image: appetizersImg,
    category: "Appetizers",
    isVegetarian: true,
  },
  {
    id: 3,
    name: "Chicken 65",
    description: "Spicy deep-fried chicken bites with curry leaves and green chilies",
    price: "399",
    image: appetizersImg,
    category: "Appetizers",
    isSpicy: true,
  },
  {
    id: 4,
    name: "Mixed Pakora",
    description: "Assorted vegetable fritters with mint and tamarind chutney",
    price: "249",
    image: appetizersImg,
    category: "Appetizers",
    isVegetarian: true,
  },
  {
    id: 5,
    name: "Butter Chicken",
    description: "Tender chicken in rich tomato cream sauce with aromatic spices and kasuri methi",
    price: "499",
    image: butterChickenImg,
    category: "Main Courses",
  },
  {
    id: 6,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice layered with spiced chicken, saffron, and caramelized onions",
    price: "449",
    image: biryaniImg,
    category: "Main Courses",
  },
  {
    id: 7,
    name: "Palak Paneer",
    description: "Cottage cheese cubes in creamy spinach curry with garlic and ginger",
    price: "399",
    image: palakPaneerImg,
    category: "Main Courses",
    isVegetarian: true,
  },
  {
    id: 8,
    name: "Tandoori Chicken",
    description: "Yogurt-marinated chicken grilled in traditional clay oven with Indian spices",
    price: "549",
    image: tandooriImg,
    category: "Main Courses",
  },
  {
    id: 9,
    name: "Dal Makhani",
    description: "Black lentils slow-cooked with butter, cream, and aromatic spices",
    price: "349",
    image: palakPaneerImg,
    category: "Main Courses",
    isVegetarian: true,
  },
  {
    id: 10,
    name: "Lamb Rogan Josh",
    description: "Tender lamb in aromatic Kashmiri curry with yogurt and whole spices",
    price: "649",
    image: butterChickenImg,
    category: "Main Courses",
    isSpicy: true,
  },
  {
    id: 11,
    name: "Gulab Jamun",
    description: "Soft milk dumplings soaked in rose-flavored sugar syrup",
    price: "149",
    image: dessertsImg,
    category: "Desserts",
    isVegetarian: true,
  },
  {
    id: 12,
    name: "Rasmalai",
    description: "Cottage cheese patties in sweetened saffron milk with pistachios",
    price: "179",
    image: dessertsImg,
    category: "Desserts",
    isVegetarian: true,
  },
  {
    id: 13,
    name: "Kulfi",
    description: "Traditional Indian ice cream with cardamom, saffron, and nuts",
    price: "129",
    image: dessertsImg,
    category: "Desserts",
    isVegetarian: true,
  },
  {
    id: 14,
    name: "Masala Chai",
    description: "Traditional spiced tea with cardamom, ginger, and aromatic spices",
    price: "99",
    image: appetizersImg,
    category: "Beverages",
    isVegetarian: true,
  },
  {
    id: 15,
    name: "Mango Lassi",
    description: "Sweet yogurt drink blended with fresh mango pulp",
    price: "149",
    image: appetizersImg,
    category: "Beverages",
    isVegetarian: true,
  },
  {
    id: 16,
    name: "Fresh Lime Soda",
    description: "Refreshing lime juice with soda, salt, and cumin",
    price: "99",
    image: appetizersImg,
    category: "Beverages",
    isVegetarian: true,
  },
];
