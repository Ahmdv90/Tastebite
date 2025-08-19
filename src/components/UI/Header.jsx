import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { FiMenu, FiX } from 'react-icons/fi';
import { UserContext } from '../UserContext';
import Category from '../../MockData/Category';
import recipes from '../../MockData/recipes';
import Delicious from '../../MockData/Delicious';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const { avatar, setSearch } = useContext(UserContext);

  const getInitial = (key, def) => localStorage.getItem(key) || def;

  const [selectedHome, setSelectedHome] = useState(() => getInitial('selectedHome', '/home'));
  const [selectedRecipe, setSelectedRecipe] = useState(() => getInitial('selectedRecipe', '/recipe'));
  const [selectedPage, setSelectedPage] = useState(() => getInitial('selectedPage', '/page'));
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('_token'));
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showAllResults, setShowAllResults] = useState(false);

  useEffect(() => {
    localStorage.setItem('selectedHome', selectedHome);
  }, [selectedHome]);

  useEffect(() => {
    localStorage.setItem('selectedRecipe', selectedRecipe);
  }, [selectedRecipe]);

  useEffect(() => {
    localStorage.setItem('selectedPage', selectedPage);
  }, [selectedPage]);

  useEffect(() => {
    const onStorage = () => setIsAuth(!!localStorage.getItem('_token'));
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function getHomeValue(path) {
    if (path === '/home' || path === '/home1' || path === '/home2') return path;
    return '/home';
  }
  function getRecipeValue(path) {
    if (path === '/recipe' || path === '/recipe/1' || path === '/recipe/2') return path;
    return '/recipe';
  }
  function getPageValue(path) {
    if (path === '/page' || path === '/about' || path === '/categories' || path === '/search' || path === '/blog' || path === '/favorites' || path === '/page/2') return path;
    return '/page';
  }

  // --- useEffect для синхронизации селектов с url ---
  useEffect(() => {
    setSelectedHome(getHomeValue(location.pathname));
    setSelectedRecipe(getRecipeValue(location.pathname));
    setSelectedPage(getPageValue(location.pathname));
  }, [location.pathname]);
  // --------------------------------------------------------

  const handleSelect = (e, type) => {
    const value = e.target.value;

    if (type === 'home') setSelectedHome(value);
    else if (type === 'recipe') setSelectedRecipe(value);
    else if (type === 'page') setSelectedPage(value);

    if (value) {
      navigate(value);
      setIsMenuOpen(false); 
    }
  };

  const handleOpenSearch = (e) => {
    e.preventDefault();
    setIsSearchOpen(true);
  };



useEffect(() => {
  if (searchQuery.trim() === '') {
    setSearchResults([]);
  } else {
    const categoryResults = Array.isArray(Category.categories)
      ? Category.categories
          .filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map(item => ({
            ...item,
            _type: 'category'
          }))
      : [];

    const recipeResults = Array.isArray(recipes)
      ? recipes
          .filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map(item => ({
            ...item,
            _type: 'recipe'
          }))
      : [];

    const deliciousResults = Array.isArray(Delicious)
      ? Delicious
          .filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map(item => ({
            ...item,
            _type: 'delicious'
          }))
      : [];

    setSearchResults([...categoryResults, ...recipeResults, ...deliciousResults]);
  }
}, [searchQuery]);

  return (
    <div className="max-w-[1210px] w-full mx-auto px-4">
      <header className="flex justify-between items-center py-4 bg-white relative">
        {/* Desktop */}
        <div className="hidden md:flex items-center w-full justify-between">
          <div>
            <img src="/Logo.svg" alt="Logo" className="h-8 md:h-auto" />
          </div>
          <nav className="flex items-center space-x-6">
            <select
              value={selectedHome}
              onChange={(e) => handleSelect(e, 'home')}
              className="bg-transparent focus:outline-none cursor-pointer"
            >
              <option  value="/home">Homepage</option>
              <option value="/home1">Home 1</option>
              <option value="/home2">Home 2</option>
            </select>

            <select
              value={selectedRecipe}
              onChange={(e) => handleSelect(e, 'recipe')}
              className="bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="/recipe">Recipe Page</option>
              <option value="/recipe/1">All Recipes</option>
              <option value="/recipe/2">Single Recipe</option>
            </select>

            <select
              value={selectedPage}
              onChange={(e) => handleSelect(e, 'page')}
              className="bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="/page">Pages</option>
              <option value="/about">About</option>
              <option value="/favorites">Favorites</option>
              <option value="/categories">Categories</option>
              <option value="/search">Search Menu</option>
              <option value="/blog">Blog</option>
            </select>

            <button
              onClick={() => navigate('/buy')}
              className="focus:outline-none cursor-pointer"
            >
              Buy
            </button>
          </nav>
          <div className="flex items-center space-x-4">
            <button onClick={handleOpenSearch} className="cursor-pointer focus:outline-none">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            {isAuth ? (
              <img
                src={avatar || 'https://randomuser.me/api/portraits/lego/1.jpg'}
                alt="avatar"
                className="w-8 h-8 rounded-full"
                onClick={() => navigate('/profile')}
                style={{ cursor: 'pointer' }}
              />
            ) : (
              <button
                className="focus:outline-none px-3 py-1 border rounded text-sm"
                onClick={() => navigate('/login')}
              >
                Логин
              </button>
            )}
          </div>
        </div>
        <div className="flex md:hidden items-center w-full gap-4">
          <img src="/Logo.svg" alt="Logo" className="h-8" />
          <button
            onClick={handleOpenSearch}
            className="mx-auto flex items-center justify-center cursor-pointer focus:outline-none"
            style={{ flex: 1, justifyContent: 'end' }}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <div className="flex items-center space-x-2">
            {isAuth ? (
              <img
                src={avatar || 'https://randomuser.me/api/portraits/lego/1.jpg'}
                alt="avatar"
                className="w-8 h-8 rounded-full"
                onClick={() => navigate('/profile')}
                style={{ cursor: 'pointer' }}
              />
            ) : (
              <button
                className="focus:outline-none px-2 py-1 border rounded text-xs"
                onClick={() => navigate('/login')}
              >
                Логин
              </button>
            )}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="focus:outline-none ml-2">
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
        {/* Мобильное меню */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t mt-2 py-4 px-4 flex flex-col space-y-3 z-50 md:hidden">
            <select
              value={selectedHome}
              onChange={(e) => handleSelect(e, 'home')}
              className="bg-transparent border-b py-1 focus:outline-none"
            >
              <option value="/home">Homepage</option>
              <option value="/home1">Home 1</option>
              <option value="/home2">Home 2</option>
            </select> 

            <select
              value={selectedRecipe}
              onChange={(e) => handleSelect(e, 'recipe')}
              className="bg-transparent border-b py-1 focus:outline-none"
            >
              <option value="/recipe">Recipe Page</option>
              <option value="/recipe/1">All Recipes</option>
              <option value="/recipe/2">Single Recipe</option>
            </select>

            <select
              value={selectedPage}
              onChange={(e) => handleSelect(e, 'page')}
              className="bg-transparent border-b py-1 focus:outline-none"
            >
              <option value="/page">Pages</option>
              <option value="/about">About</option>
              <option value="/favorites">Favorites</option>
              <option value="/categories">Categories</option>
              <option value="/search">Search Menu</option>
              <option value="/blog">Blog</option>
            </select>

            <button
              onClick={() => {
                navigate('/buy');
                setIsMenuOpen(false);
              }}
              className="text-left mt-2 cursor-pointer"
            >
              Buy
            </button>
          </div>
        )}
      </header>
      {isSearchOpen && (
        <div
          className="absolute inset-0 bg-[#f3f3f3] z-50 flex justify-center items-start "
        >
          <div
            className="bg-[#f3f3f3] p-4 w-full max-w-[1210px] mx-auto flex flex-col transition-all duration-300 "
            style={{
              scrollbarWidth:'none',
              height: !showAllResults
                ? (searchResults.length > 0
                    ? (searchResults.length <= 6 ? 260 : 140)
                    : 140)
                : (searchResults.length > 10 ? 'calc(100vh - 100px)' : 'auto'),
              overflowY: showAllResults && searchResults.length > 10 ? 'auto' : 'visible'
            }}
          >
            <div className="flex justify-between items-center mb-4">
              <input
                type="text"
                placeholder="Поиск..."
                className="w-full border-b border-gray-300 px-4 py-2"
                autoFocus
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setShowAllResults(false);
                }}
              />
              <button onClick={() => setIsSearchOpen(false)} className="ml-2">
                <FiX size={24} />
              </button>
            </div>
            {searchQuery ? (
              searchResults.length > 0 ? (
                <div className="flex flex-col items-stretch">
                  <ul className="mt-2">
                    {(showAllResults ? searchResults : searchResults.slice(0, 6)).map(result => (
                      <li
                        key={result.id || result.title}
                        className="flex border-b border-gray-300 py-2 items-center cursor-pointer hover:bg-gray-100"
                        onClick={() => {
                          if (result._type === 'recipe') {
                            navigate(`/recipe/${result.id}`);
                            setIsSearchOpen(false);
                          } else if (result._type === 'category') {
                            navigate(`/category/${result.id || result.title}`);
                            setIsSearchOpen(false);
                          } else if (result._type === 'delicious') {
                            navigate(`/delicious/${result.id || result.title}`);
                            setIsSearchOpen(false);
                          }
                        }}
                      >
                        {result.image && (
                          <img
                            src={result.image}
                            alt={result.title}
                            className="w-12 h-12 object-cover rounded-[100px] mr-2"
                          />
                        )}
                        <div className='flex flex-col'>
                          <span className="font-medium">{result.title}</span>
                          <span className="ml-2 text-xs text-black font-semibold">
                            {result._type === 'category' && 'Category'}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {searchResults.length > 6 && !showAllResults && (
                    <button
                      className="mt-4 mx-auto px-2 py-1 border rounded text-sm bg-white hover:bg-gray-100"
                      onClick={() => {
                        setSearch(searchResults);
                        navigate('/Search');
                      }}
                    >
                      Показать все {searchResults.length} результатов
                    </button>
                  )}
                  {showAllResults && searchResults.length > 6 && (
                    <button
                      className="mt-4 mx-auto px-2 py-1 border rounded text-sm bg-white hover:bg-gray-100"
                      onClick={() => {
                        setShowAllResults(false);
                      }}
                    >
                      Скрыть
                    </button>
                  )}
                </div>
              ) : (
                <p className="text-center">Ничего не найдено</p>
              )
            ) : (
              <p className="text-center">Введите запрос для поиска...</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


