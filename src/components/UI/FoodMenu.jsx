import React from 'react';
import recipes from '../../MockData/recipes';


const FoodMenu = () => {
  return (
    <section className="max-w-[1110px] mx-auto px-4 py-12  "
    style={{ fontFamily: '"Playfair Display", serif' }}>
      <h2 className="text-4xl font-bold mb-10">Hand-Picked Collections</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
        {recipes.foodMenuItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow-sm"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-[230px] object-cover"
            />
            <div className="p-5 flex justify-between items-center">
              <h3 className="text-xl font-semibold leading-snug mb-4">
                {item.title}
              </h3>
              <button className="text-sm px-3 py-1 border border-gray-400 rounded">
                156 Recipes
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}; 

export default FoodMenu;
