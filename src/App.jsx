import React from 'react';
import { Routes, Route, Navigate } from 'react-router';
import MainLayout from './Layout/MainLayout';
import PrivateLayout from './Layout/PrivateLayout';
import { UserProvider } from './components/UserContext';

import Home from './Pages/Home';
import HomePage from './Pages/InPages/HomePage';
import Login from './components/Login';
import SignUp from './components/SignUp';

import './App.css';
import Profile from './Pages/Profile';
import { User } from 'lucide-react';
import About from './Pages/About';
import Favorites from './Pages/InPages/Favorites';
import Categories from './Pages/Categories';
import InCategories from './Pages/InPages/InCategories';
import HomePage1 from './Pages/InPages/HomePage1';
import SearchResults from './Pages/InPages/SearchResults';
import BlogPost from './Pages/BlogPost';



export default function App() {
  return (
    <UserProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

          <Route element={<MainLayout />}>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Приватные страницы */}
        <Route element={<PrivateLayout />}>
          <Route path="/home" element={<Home />}/>
            <Route path="/home1" element={<HomePage />} />
             <Route path='/home2' element={<HomePage1/>}/>
             <Route path='/Search' element={<SearchResults/>} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path='/blog' element = {<BlogPost/>} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/in-categories" element={<InCategories />} />
        </Route>
      </Routes>
      </UserProvider>
  );
}
