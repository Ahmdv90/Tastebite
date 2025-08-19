import React, { useContext } from 'react'
import Category from '../../MockData/Category'
import Delicious from '../../MockData/Delicious'
import { StarRating } from '../../MockData/StarRating'
import { UserContext } from '../../components/UserContext'
import { Calendar, MessageSquare } from 'lucide-react'
import FoodMenu from './../../components/UI/FoodMenu';
import LatestRecipes from './../../components/UI/LatestResipes';
import Letter from './../../components/UI/Letter';

export default function HomePage1() {
    const { avatar } = useContext(UserContext)  
  return (
    <div className=''>
        <div className='w-full bg-[url("/Images/AppleTart.png")] h-screen bg-cover bg-center'>

        </div>
        <div className='w-full max-w-[1210px] mx-auto px-4 md:px-8 lg:px-12 min-h-auto flex flex-col'>
            <div>
                        <div className='flex flex-col  justify-between mb-4 mt-10'>
                          <h1 className='text-start text-[36px] font-bold'
                          style={{ fontFamily: '"Playfair Display", serif' }}>Popular Categories</h1>
                        <div className='flex flex-wrap justify-between sm:flex-row mt-10'>
                          {Category.popularCategories.map((category) => (
                            <div
                              onClick={() => console.log(category.title)}
                              key={category.id}
                              className='bg-white w-[100px] sm:w-[160px] overflow-hidden rounded-lg flex flex-col items-center mb-6 cursor-pointer transition-shadow hover:shadow-lg'
                            >
                              <img
                                src={category.image}
                                alt={category.title}
                                className='w-[100px] h-[100px] sm:w-[160px] sm:h-[160px] rounded-full object-cover'
                              />
                              <div className='p-4'>
                                <h2 className='text-lg text-center font-semibold'>{category.title}</h2>
                              </div>
                            </div>
                          ))}
                        </div>
                        </div>  
            </div>
            <div className='w-full mb-16'>
                    <h1
                        className='text-start text-[36px] font-bold mb-6'
                        style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                        Super Delicious
                    </h1>

                    {/* Карточки */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {Delicious.superDelicious.map((delicious) => (
                        <div
                            key={delicious.id}
                            className='bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 flex flex-col'
                        >
                            <img
                            src={delicious.image}
                            alt={delicious.title}
                            className='w-full h-[263px] object-cover'
                            />
                            <div className='p-4 flex flex-col justify-between flex-grow'>
                            <div>
                                <h2 className='text-lg font-semibold mb-1'>{delicious.title}</h2>
                                <StarRating rating={delicious.rate} />
                            </div>

                            <div className='flex items-center gap-2 mt-4'>
                                <img
                                src={avatar}
                                alt='User avatar'
                                className='w-8 h-8 rounded-full object-cover border'
                                />
                                <span className='text-gray-600 text-sm'>{delicious.author}</span>
                            </div>

                            <div className='flex items-center justify-end gap-4 mt-3 text-gray-600 text-sm'>
                                <div className='flex items-center gap-1'>
                                <Calendar className='w-4 h-4' />
                                <span>{delicious.date}</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                <MessageSquare className='w-4 h-4' />
                                <span>{delicious.comments}</span>
                                </div>
                            </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <FoodMenu />
            </div>
            <div>
                <LatestRecipes />
            </div>
        </div>
        <div className='w-full mt-10 '>
            <Letter />
        </div>
    </div>
  )
}
 