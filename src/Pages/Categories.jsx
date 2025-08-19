import React from 'react'
import Category from '../MockData/Category'


export default function Categories() {
  return (
    <div className='w-full max-w-[1200px] mx-auto px-4 md:px-8 lg:px-12 min-h-screen flex flex-col justify-center'>
      <div>
        <div className='flex items-center justify-between mt-12 mb-10'>
          <h1
            className='text-3xl md:text-5xl font-bold'
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Categories
          </h1>
        </div>
        <div
          className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-12 gap-x-6 justify-items-center mb-10'
        >
          {Category.categories.map((category) => (
            <div
              key={category.id}
              className='flex flex-col items-center'
            >
              <img
                src={category.image}
                alt={category.title}
                className='w-[120px] h-[120px] md:w-[160px] md:h-[160px] lg:w-[180px] lg:h-[180px] object-cover rounded-full shadow-lg transition-transform duration-300 hover:scale-105'
                style={{ border: '4px solid #fff' }}
              />
              <h2
                className='text-base md:text-lg font-semibold mt-4 text-center'
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                {category.title}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
 