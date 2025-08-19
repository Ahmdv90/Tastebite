import React, { useState } from 'react';
import recipes from '../../MockData/recipes';

export default function LatestRecipes({
  initialCount = 24,
  loadStep = 12,
  gridCols = 'grid-cols-2 sm:grid-cols-2 md:grid-cols-4',
  maxRows,
  className = '',
}) {
  const maxItems = maxRows ? maxRows * parseInt(gridCols.replace(/\D/g, '')) : recipes.recipes.length;

  const INITIAL_COUNT = Math.min(initialCount, maxItems);
  const LOAD_STEP = loadStep;

  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const loadMore = () => {
    const nextCount = visibleCount + LOAD_STEP;
    setVisibleCount(nextCount > maxItems ? maxItems : nextCount);
  };

  const showLess = () => setVisibleCount(INITIAL_COUNT);

  const allVisible = visibleCount >= maxItems;

  return (
    <div className={`max-w-7xl mx-auto px-4 py-12 ${className}`}>
      <h2 className="text-3xl font-bold mb-8">Latest Recipes</h2>

      <div className={`grid ${gridCols} gap-6`}>
        {recipes.recipes.slice(0, visibleCount).map(({ id, title, image }) => (
          <div
            key={id}
            className="rounded overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white"
          >
            <img
              src={image}
              alt={title}
              className="w-full h-40 object-cover transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
            <div className="p-3">
              <h3 className="font-semibold text-lg">{title}</h3>
            </div>
          </div> 
        ))}
      </div>

      <div className="flex justify-center mt-8 gap-4">
        {!allVisible && (
          <button
            onClick={loadMore}
            className="bg-transparent border border-gray-900 hover:bg-gray-100 text-black font-semibold px-6 py-3 rounded shadow transition-opacity duration-200 opacity-90 hover:opacity-100"
          >
            Load More
          </button>
        )}

        {allVisible && visibleCount > INITIAL_COUNT && (
          <button
            onClick={showLess}
            className="bg-white bg-opacity-30 hover:bg-opacity-50 border border-[#FF6433] text-[#FF6433] font-semibold px-6 py-3 rounded shadow transition-opacity duration-200"
          >
            Show Less
          </button>
        )}
      </div>
    </div>
  );
}
