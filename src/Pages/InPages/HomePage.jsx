import React, { useContext, useState } from 'react'
import Delicious from '../../MockData/Delicious'
import foodmenu from '../../MockData/recipes';
import { StarRating } from '../../MockData/StarRating'
import Letter from './../../components/UI/Letter'
import { UserContext } from '../../components/UserContext'
import freshRecipes from '../../MockData/recipes'
import { Calendar, MessageSquare } from 'lucide-react'
import Button from './../../components/UI/Button';
import LatestRecipes from './../../components/UI/LatestResipes';

export default function HomePage() {
  const { avatar } = useContext(UserContext)
  const [selectedRecipeIndex, setSelectedRecipeIndex] = useState(0);

  const recipes = [
    {
      id: 1,
      image: "/Images/pancaker.png",
      title: "Pumpkin Marshmallow Pie",
      description: "The perfect dessert for fall! I finally found the perfect way to make the flakiest crust, and the toasted marshmallow is to die for!",
      author: "Tricia Albert",
      comments: 456,
      date: "Yesterday",
      rate: 5,
      type: "main"
    },
    {
      id: 2,
      image: "/Images/Burger.svg",
      title: "Mighty Cheesy Breakfast Burger",
      description: "",
      author: "Tricia Albert",
      comments: 456,
      date: "Yesterday",
      rate: 5,
      type: "burger"
    },
    {
      id: 3,
      image: "/Images/Burger.svg",
      title: "Classic Beef Burger",
      description: "",
      author: "Tricia Albert",
      comments: 123,
      date: "Yesterday",
      rate: 4,
      type: "burger"
    },
    {
      id: 4,
      image: "/Images/Burger.svg",
      title: "Veggie Burger",
      description: "",
      author: "Tricia Albert",
      comments: 78,
      date: "Yesterday",
      rate: 4,
      type: "burger"
    },
    {
      id: 5,
      image: "/Images/Burger.svg",
      title: "Spicy Chicken Burger",
      description: "",
      author: "Tricia Albert",
      comments: 99,
      date: "Yesterday",
      rate: 5,
      type: "burger"
    }
  ];

  return (
    <div className='w-full max-w-[1210px] mx-auto px-4 md:px-8 lg:px-12 min-h-screen flex flex-col'>

      {/* Delicious */}
      <div className='mt-12 mb-10'>
        <div className='grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
          {Delicious.sweets.map(item => (
            <div
              key={item.id}
              className='flex flex-col border border-gray-200 rounded-xl shadow-lg items-center bg-white transition-transform duration-300 hover:scale-105 active:scale-95 hover:shadow-xl'
            >
              <img
                src={item.image}
                alt={item.title}
                className='w-full h-[240px] sm:h-[300px] md:h-[338px] object-cover rounded-t-xl'
              />
              <div className='p-4 w-full flex flex-col items-start'>
                <StarRating rating={item.rate} />
                <h3 className='text-lg font-semibold mt-2 mb-1'>{item.title}</h3>
                <p className='text-gray-500 text-sm'>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className='w-full mt-10'>
          <Letter />
        </div>
      </div>

      <div className='border border-gray-200 mt-10'></div>

      {/* Main Content */}
      <div className='flex flex-col lg:flex-row mt-10 gap-8'>

        {/* Left Column */}
        <div className='flex flex-col flex-1'>
          <div className='flex justify-between items-center mb-4'>
            <h1 className='text-3xl font-bold' style={{ fontFamily: 'Playfair Display, serif' }}>
              Latest Recipes
            </h1>
          </div>

          <div className='flex flex-col'>
            {recipes.map((recipe, i) => {
              const isSelected = i === selectedRecipeIndex;

              return (
                <div
                  key={recipe.id}
                  onClick={() => setSelectedRecipeIndex(i)}
                  className={`flex ${isSelected ? 'flex-col' : 'flex-col sm:flex-row'} gap-5 rounded-2xl border border-gray-200 bg-white shadow-md mb-10 mt-10 transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer`}
                >
                  <img
                    className={`${isSelected ? 'w-full h-[300px] sm:h-[475px] rounded-t-2xl sm:rounded-l-2xl' : 'w-full sm:w-[350px] h-[264px] sm:rounded-l-2xl rounded-t-2xl'} object-cover`}
                    src={recipe.image}
                    alt={recipe.title}
                  />
                  <div className={`${isSelected ? 'px-6 pb-6' : 'p-6'} flex flex-col justify-start`}>
                    <StarRating rating={recipe.rate} />
                    <h2 className={`${isSelected ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'} font-semibold mt-2 mb-1`}>
                      {recipe.title}
                    </h2>
                    {isSelected && recipe.description && (
                      <p className='text-gray-600 text-start'>{recipe.description}</p>
                    )}
                    <div className='flex items-center gap-2 mt-4'>
                      <img
                        src={avatar}
                        alt="User avatar"
                        className="w-8 h-8 rounded-full object-cover border"
                      />
                      <span className='text-gray-600 text-sm'>{recipe.author}</span>
                    </div>
                    <div className={`flex items-center ${isSelected ? 'mt-4' : 'mt-6'} gap-6`}>
                      <div className='flex items-center gap-1 text-gray-600'>
                        <Calendar className='w-4 h-4' /> {recipe.date}
                      </div>
                      <div className='flex items-center gap-1 text-gray-600'>
                        <MessageSquare className='w-4 h-4' /> {recipe.comments}
                      </div>
                    </div>
                  </div>
                </div> 
              );
            })}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className='flex flex-col w-full lg:w-[350px]'>
          <div className='w-full border border-gray-200 rounded-lg mb-10'>
            <img
              className='m-auto mt-10 object-cover rounded-t-2xl w-[200px] h-[200px]'
              src="/Images/Tara.png"
              alt="Tara"
            />
            <div className='flex flex-col items-center mt-4 px-4 pb-6'>
              <h2 className='text-center text-[24px] font-semibold mt-4'>Hi, I’m Tara</h2>
              <p className='text-center text-[16px] font-light'>
                I’m a former dentist with a big passion for food, now I’m full time food blogger. I love exploring new cooking techniques as well as easy and fun recipes.
              </p>
              <Button variant='secondary' className='text-center mt-4 w-30 border-2'>
                Read more
              </Button>
            </div>
          </div>

          {/* Fresh Recipes */}
          <div className='mt-8'>
            <h6
              className='text-[30px] font-bold mb-6'
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Fresh Recipes
            </h6>
            <div className='grid grid-cols-2 sm:grid-cols-2 gap-6 mt-10'>
              {freshRecipes.freshRecipes.map((recipe) => (
                <div key={recipe.id} className='flex flex-col items-start gap-4'>
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className='w-[80px] h-[80px] object-cover flex-shrink-0'
                  />
                  <div className='flex flex-col'>
                    <h3 className='text-base font-semibold'>{recipe.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Instagram */}
          <div className='mt-50'>
            <img src="/Images/Instargram.png" alt="" />
          </div>
        </div>
      </div>
      {/* Curated Collections*/}
      <div className=''>
            <section
      className="max-w-[1110px] mx-auto px-4 py-12"
      style={{ fontFamily: '"Playfair Display", serif' }}
    >
      <h2 className="text-4xl font-bold mb-10">Curated Collections</h2>

      <div className="flex flex-wrap justify-between gap-y-8">
        {foodmenu.foodMenuItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow-sm w-full sm:w-[48%] lg:w-[32%]"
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

      </div>
      <div>
      <LatestRecipes gridCols="grid-cols-2 sm:grid-cols-2 md:grid-cols-3  " />
      </div>
    </div>
  )
}
