import React, { createContext, useEffect, useState } from 'react';
import API from '../../axios/index';
import Category from '../MockData/Category';

export const UserContext = createContext();

export function tryDecodeJWT(token) {
  try {
    if (!token || token.split('.').length !== 3) return null;
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return {
      username: payload.username || payload.name || payload.sub || '',
      email: payload.email || payload.email || '',
    };
  } catch (e) {
    return null;
  }
}

export const UserProvider = ({ children }) => {
  const [avatar, setAvatar] = useState(null);
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const storedAvatar = localStorage.getItem('avatar');
    if (storedAvatar) setAvatar(storedAvatar);

    const storedUserRaw = localStorage.getItem('user');
    let parsedUser = null;
    if (storedUserRaw) {
      try { parsedUser = JSON.parse(storedUserRaw); } catch(e) { parsedUser = null; }
    }
    if (parsedUser) setUser(parsedUser);

    const storedFav = localStorage.getItem('favorites');
    if (storedFav) {
      try { setFavorites(JSON.parse(storedFav)); } catch(e) { setFavorites([]); }
    }

    const token = localStorage.getItem('_token');
    if (token) {
      API.defaults.headers.common['Authorization'] = `Token ${token}`;
      // Если нет user в localStorage — пытаемся декодировать токен
      if (!parsedUser) {
        const decoded = tryDecodeJWT(token);
        if (decoded && (decoded.email || decoded.username)) {
          setUser(decoded);
          localStorage.setItem('user', JSON.stringify(decoded));
        }
      }
    }
  }, []);

  const saveAvatar = (base64) => { localStorage.setItem('avatar', base64); setAvatar(base64); };
  const deleteAvatar = () => { localStorage.removeItem('avatar'); setAvatar(null); };
  const saveUser = (userData) => { localStorage.setItem('user', JSON.stringify(userData)); setUser(userData); };
  const logout = () => { localStorage.removeItem('_token'); delete API.defaults.headers.common['Authorization']; setUser(null); };
  const deleteAccount = () => { localStorage.removeItem('user'); localStorage.removeItem('_token'); delete API.defaults.headers.common['Authorization']; setUser(null); };
  const disconnectFacebook = () => { console.log('disconnectFacebook'); };
  const disconnectGoogle = () => { console.log('disconnectGoogle'); };
  const unsubscribeNewsletter = () => { if (user) { const updated = { ...user, newsletter: false }; saveUser(updated); } };
  const addFavorite = (recipe) => { if (favorites.some(f=>String(f.id)===String(recipe.id))) return; const updated=[...favorites,recipe]; setFavorites(updated); localStorage.setItem('favorites', JSON.stringify(updated)); };
  const removeFavorite = (id) => { const updated = favorites.filter(f=>String(f.id)!==String(id)); setFavorites(updated); localStorage.setItem('favorites', JSON.stringify(updated)); };
  const setSearch = (results) => setSearchResults(results);

  return (
    <UserContext.Provider value={{
      avatar, saveAvatar, deleteAvatar,
      user, saveUser, logout, deleteAccount,
      disconnectFacebook, disconnectGoogle, unsubscribeNewsletter,
      favorites, addFavorite, removeFavorite,
      searchResults, setSearch,
      categories: Category.categories
    }}>
      {children}
    </UserContext.Provider>
  );
};
