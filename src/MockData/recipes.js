const recipes = [
  {
    id: 1,
    title: "Caramel Strawberry Milkshake",
    category_id:'' ,
    image: "https://images.unsplash.com/photo-1562440499-64f46b302059?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    title: "Cashew Vegan Rice",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    title: "Smoked Salmon Salad Sandwich",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    title: "Salmon in Creamy Sun Dried Tomato Sauce",
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    title: "Healthy Jam Waffle Breakfast",
    image: "https://images.unsplash.com/photo-1505253210343-0f719d0b3bc1?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    title: "Chocolate and Banana Jar Cake",
    image: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 7,
    title: "Caramel Blueberry Scones",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 8,
    title: "Blueberry Carrot Cake",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 9,
    title: "Vegan Cauliflower Salad",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 10,
    title: "Roasted Red Pepper Soup",
    image: "https://images.unsplash.com/photo-1505253210343-0f719d0b3bc1?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 11,
    title: "Eggs and Avocado Toast",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 12,
    title: "Pork Shoulder Cashew Noodles",
    image: "https://images.unsplash.com/photo-1514516873220-ecfd1c9fa7ef?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 13,
    title: "Toasted Farfalle in Pesto Sauce",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 14,
    title: "Cheesy Bacon Burger Sliders",
    image: "https://images.unsplash.com/photo-1561758033-f9e7f3b5c1f2?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 15,
    title: "Fig and Raisins Oatmeal",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 16,
    title: "Silky Smooth Panna Cotta",
    image: "https://images.unsplash.com/photo-1556911073-52527ac437f5?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 17,
    title: "Triple Booster Cranberry Cake",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 18,
    title: "Very Berry Healthy Summer Smoothie",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 19,
    title: "Crispy Orange Chips",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 20,
    title: "Turmeric Lavender Tea",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 21,
    title: "Blue Velvet Brownies",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 22,
    title: "Birthday Cupcakes",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 23,
    title: "Gourmet Fillet in Roasted Almond Sauce",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 24,
    title: "Four Ingredient Oatmeal Pancakes",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 25,
    title: "Spicy Thai Noodles",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 26,
    title: "Mediterranean Quinoa Salad",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 27,
    title: "Classic Caesar Salad",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 28,
    title: "Avocado Toast with Poached Egg",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 29,
    title: "Banana Pancakes with Maple Syrup",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 30,
    title: "Grilled Chicken with Veggies",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80"
  },
];

const foodMenuItems = [
  {
    title: 'Sushi Combos for your Next Party',
    image: '/images/sushi.jpg',
  },
  {
    title: 'Everything Bagel',
    image: '/images/bagel.jpg',
  },
  {
    title: 'Cook Like a Chef',
    image: '/images/chef.jpg',
  },
  {
    title: 'Exquisite Dinner Recipe Ideas',
    image: '/images/dinner.jpg',
  },
  {
    title: 'The Ultimate Cookie Frenzy',
    image: '/images/cookies.jpg',
  },
  {
    title: 'For the Love of Donuts',
    image: '/images/donuts.jpg',
  },
];
 

const freshRecipes = [
  {
    "id": 1,
    "title": "Pan Fried Cod in Creamy Kale Sauce",
    "category_id": 101,
    "description": "Tender cod fillets pan-fried to perfection and served in a creamy kale sauce.",
    "image": "https://example.com/images/pan-fried-cod.jpg"
  },
  {
    "id": 2,
    "title": "Ricotta Chicken Salad",
    "category_id": 102,
    "description": "A light and refreshing chicken salad with creamy ricotta and fresh herbs.",
    "image": "https://example.com/images/ricotta-chicken-salad.jpg"
  },
  {
    "id": 3,
    "title": "Easy Chocolate Chip Cookies",
    "category_id": 103,
    "description": "Classic chocolate chip cookies with a crispy edge and chewy center.",
    "image": "https://example.com/images/choc-chip-cookies.jpg"
  },
  {
    "id": 4,
    "title": "Birthday Cupcakes",
    "category_id": 103,
    "description": "Colorful cupcakes perfect for birthday parties, topped with fluffy frosting.",
    "image": "https://example.com/images/birthday-cupcakes.jpg"
  },
  {
    "id": 5,
    "title": "4 Healthy Lunch Prep Recipes",
    "category_id": 104,
    "description": "A collection of four easy and healthy lunch recipes for weekly meal prep.",
    "image": "https://example.com/images/healthy-lunch-prep.jpg"
  },
  {
    "id": 6,
    "title": "Berry Maddness Biscuits",
    "category_id": 105,
    "description": "Fluffy biscuits packed with a mix of fresh berries for a fruity twist.",
    "image": "https://example.com/images/berry-maddness-biscuits.jpg"
  },
  {
    "id": 7,
    "title": "Tumeric Lavender Tea",
    "category_id": 106,
    "description": "A calming and detoxifying tea with turmeric and lavender infusion.",
    "image": "https://example.com/images/tumeric-lavender-tea.jpg"
  },
  {
    "id": 8,
    "title": "Four Ingredient Oatmeal Pancakes",
    "category_id": 101,
    "description": "Quick and healthy pancakes made with just four simple ingredients.",
    "image": "https://example.com/images/oatmeal-pancakes.jpg"
  },
  {
    "id": 9,
    "title": "Orange and Lemon Curd Tartlets",
    "category_id": 103,
    "description": "Mini tartlets filled with tangy orange and lemon curd, perfect for desserts.",
    "image": "https://example.com/images/orange-lemon-tartlets.jpg"
  },
  {
    "id": 10,
    "title": "Gourmet Fillet in Roasted Almond Sauce",
    "category_id": 101,
    "description": "A gourmet-style fillet served with a rich roasted almond sauce.",
    "image": "https://example.com/images/gourmet-fillet-almond-sauce.jpg"
  }
]





export default { recipes, foodMenuItems ,freshRecipes };
