import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { UserContext } from '../../components/UserContext';
import recipesData from '../../MockData/recipes';

export default function InCategories() {
  const params = useParams();
  const navigate = useNavigate();
  const { id: paramId, slug: paramSlug, category: paramCategory } = params;
  const categoryParam = paramId || paramSlug || paramCategory;

  const { categories = [], favorites = [], addFavorite, removeFavorite } = useContext(UserContext);

  const [items, setItems] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);

  // Поддерживаем разные формы mock-данных:
  const allRecipes = recipesData?.recipes || recipesData || [];

  useEffect(() => {
    // Фильтрация по id/slug/name категории
    const filtered = allRecipes.filter((r) => {
      if (!categoryParam) return true;
      const catMatch =
        (r.category && String(r.category).toLowerCase() === String(categoryParam).toLowerCase()) ||
        (r.categoryId && String(r.categoryId) === String(categoryParam)) ||
        (r.categorySlug && String(r.categorySlug).toLowerCase() === String(categoryParam).toLowerCase());
      return catMatch;
    });
    setItems(filtered);
    setVisibleCount(12);
  }, [categoryParam, JSON.stringify(allRecipes)]);

  const loadMore = () => setVisibleCount((c) => c + 12);

  const isFavorite = (recipe) => favorites.some((f) => String(f.id) === String(recipe.id));

  const toggleFavorite = (recipe, e) => {
    // предотвращаем переход по карточке при клике на кнопку
    e.stopPropagation();
    if (isFavorite(recipe)) removeFavorite(recipe.id);
    else addFavorite(recipe);
  };

  const categoryTitle =
    categories.find((c) =>
      String(c.id) === String(categoryParam) ||
      String(c.slug)?.toLowerCase() === String(categoryParam)?.toLowerCase() ||
      String(c.name)?.toLowerCase() === String(categoryParam)?.toLowerCase()
    )?.name || categoryParam || 'Категория';

  return (
    <div className="max-w-[1110px] mx-auto px-4 py-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">{categoryTitle}</h1>
        <p className="text-sm text-gray-600 mt-1">{items.length} рецептов</p>
      </header>

      {items.length === 0 ? (
        <div className="py-20 text-center text-gray-500">Рецепты не найдены в этой категории.</div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {items.slice(0, visibleCount).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition"
                onClick={() => navigate(`/recipe/${item.id}`)}
              >
                <div className="h-[180px] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-3 flex flex-col gap-2">
                  <div className="flex items-start justify-between">
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <button
                      onClick={(e) => toggleFavorite(item, e)}
                      aria-label="Сохранить в избранное"
                      className={`px-2 py-1 text-xs rounded ${isFavorite(item) ? 'bg-orange-500 text-white' : 'border'}`}
                    >
                      {isFavorite(item) ? 'Сохранено' : 'Сохранить'}
                    </button>
                  </div>

                  <p className="text-xs text-gray-600 line-clamp-2">{item.description}</p>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-[#FF642F] font-semibold">{item.rate ?? ''}</span>
                    <span className="text-xs text-gray-500">{item.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-6 gap-3">
            {visibleCount < items.length && (
              <button
                onClick={loadMore}
                className="py-2 px-4 bg-orange-500 text-white rounded"
              >
                Показать ещё
              </button>
            )}

            {visibleCount > 12 && (
              <button
                onClick={() => setVisibleCount(12)}
                className="py-2 px-4 border rounded"
              >
                Показать меньше
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
