import React, { useContext, useState } from 'react';
import { UserContext } from '../../components/UserContext';
import { useNavigate } from 'react-router';

export default function SearchResults() {
  const { searchResults = [], setSearch } = useContext(UserContext);
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(12);
  const [query, setQuery] = useState('');

  const results = searchResults || [];

  const loadMore = () => setVisibleCount((c) => c + 12);

  const handleNewSearch = () => {
    // Простая фильтрация по title — обновляет контекст
    const filtered = results.filter(r => (r.title || '').toLowerCase().includes(query.toLowerCase()));
    setSearch(filtered);
  };

  return (
    <div className="max-w-[1110px] mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Search Results</h1>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Новый поиск..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border px-3 py-2 rounded"
          />
          <button onClick={handleNewSearch} className="px-4 py-2 bg-orange-500 text-white rounded">Search</button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-20 text-center text-gray-500">Результатов не найдено.</div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {results.slice(0, visibleCount).map((item) => (
              <div
                key={item.id || item.title}
                className="bg-white rounded-lg overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition"
                onClick={() => {
                  // если это рецепт с id — переходим на страницу рецепта
                  if (item._type === 'recipe' && item.id) navigate(`/recipe/${item.id}`);
                  else if (item._type === 'category') navigate(`/category/${item.id || item.title}`);
                  else if (item._type === 'delicious') navigate(`/delicious/${item.id || item.title}`);
                }}
              >
                {item.image && (
                  <div className="h-[160px] w-full overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="p-3">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{item._type}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-6 gap-3">
            {visibleCount < results.length && (
              <button onClick={loadMore} className="py-2 px-4 bg-orange-500 text-white rounded">Показать ещё</button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
