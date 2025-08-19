const categories = [
  {
    id: 1,
    title: "Seafood",
    image: "/Images/Seafood.png",
    category_id: "seafood",
    url: "/categories/seafood"
  },
  {
    id: 2,
    title: "Soup",
    image: "/Images/Soup.png",
    url: "/categories/soup"
  },
  {
    id: 3,
    title: "Pancakes",
    image: "/Images/pancakers.png",
    url: "/categories/pancakes"
  },
  {
    id: 4,
    title: "Meat",
    image: "/Images/meat.png",
    url: "/categories/meat"
  },
  {
    id: 5,
    title: "Chicken",
    image: "/Images/chicken.png",
    url: "/categories/chicken"
  },
  {
    id: 6,
    title: "Less than 30 min",
    image: "/Images/lees.png",
    url: "/categories/less-than-30-min"
  },
  {
    id: 7,
    title: "Pasta",
    image: "/Images/Pasta.svg",
    url: "/categories/pasta"
  },
  {
    id: 8,
    title: "Pizza",
    image: "/Images/pastries.png",
    url: "/categories/pizza"
  },
  {
    id: 9,
    title: "Cake",
    image: "/Images/cake.png",
    url: "/categories/cake"
  },
  {
    id: 10,
    title: "Pastries",
    image: "/Images/Pizza.svg",
    url: "/categories/pastries"
  },
  {
    id: 11,
    title: "Burger",
    image: "/Images/Burger.svg",
    url: "/categories/burger"
  },
  {
    id: 12,
    title: "Vegan",
    image: "/Images/Vegan.png",
    url: "/categories/vegan"
  },
  {
    id: 13,
    title: "Desserts",
    image: "/Images/Desserts.svg",
    url: "/categories/desserts"
  },
  {
    id: 14,
    title: "Smoothies",
    image: "/Images/Smoothies.svg",
    url: "/categories/smoothies"
  },
  {
    id: 15,
    title: "Breakfast",
    image: "/Images/Breakfast.png",
    url: "/categories/breakfast"
  },
  {
    id: 16,
    title: "Salad",
    image: "/Images/salad.png",
    url: "/categories/salad"
  },
  {
    id: 17,
    title: "Sandwiches",
    image: "/Images/sandwiches.png",
    url: "/categories/sandwiches"
  },
  {
    id: 18,
    title: "Waffles",
    image: "/Images/waffles.png",
    url: "/categories/waffles"
  },
  {
    id: 19,
    title: "Ramen",
    image: "/Images/ramen.png",
    url: "/categories/ramen"
  },
  { 
    id: 20,
    title: "Dips",
    image: "/Images/dips.png",
    url: "/categories/dips"
  }
];


const foodCategories = {
  Seafood: generateItems("Seafood"),
  Soup: generateItems("Soup"),
  Pancakes: generateItems("Pancakes"),
  Meat: generateItems("Meat"),
  Chicken: generateItems("Chicken"),
  "Less than 30 min": generateItems("Less than 30 min"),
  Pasta: generateItems("Pasta"),
  Pizza: generateItems("Pizza"),
  Cake: generateItems("Cake"),
  Pastries: generateItems("Pastries"),
  Burger: generateItems("Burger"),
  Vegan: generateItems("Vegan"),
  Desserts: generateItems("Desserts"),
  Smoothies: generateItems("Smoothies"),
  Breakfast: generateItems("Breakfast"),
  Salad: generateItems("Salad"),
  Sandwiches: generateItems("Sandwiches"),
  Waffles: generateItems("Waffles"),
  Ramen: generateItems("Ramen"),
  Dips: generateItems("Dips"),
};

function generateItems(category) {
  return Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    title: `${category} Recipe ${i + 1}`,
    image: `https://source.unsplash.com/400x300/?${encodeURIComponent(category)}`,
    url: `/recipes/${category.toLowerCase().replace(/\s+/g, '-')}/${i + 1}`,
  }));
}


const popularCategories = [
  {
    id: 1,
    title: "Pasta",
    image: "./Images/Pasta.svg",
    url: "/categories/pasta"
  },
  {
    id: 2,
    title: "Pizza",
    image: "./Images/Pizza.svg",
    url: "/categories/pizza"
  },
  {
    id: 3,
    title: "Vegan",
    image: "./Images/Vegan.png",
    url: "/categories/vegan"
  },
  {
    id: 4,
    title: "Desserts",
    image: "./Images/Desserts.svg",
    url: "/categories/desserts"
  },
  {
    id: 5,
    title: "Smoothies",
    image: "./Images/Smoothies.svg",
    url: "/categories/smoothies"
  },
  {
    id: 6,
    title: "Breakfast",
    image: "./Images/Breakfast.png",
    url: "/categories/breakfast"
  }
];

export default { categories, popularCategories, foodCategories };