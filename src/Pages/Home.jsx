import React from 'react'
import Delicious from '../MockData/Delicious/'
import Category from '../MockData/Category'
import Letter from '../components/UI/Letter';
import FoodMenu from '../components/UI/FoodMenu';
import LatestRecipes from '../components/UI/LatestResipes';
import { StarRating } from '../MockData/StarRating'; 


export default function Home() {
  return (
    <div className='w-full m-auto mt-10  px-2'>
    <div className='w-[1210px] max-w-full m-auto mt-10 px-2'>
      <div className='bg-[#E3F1FF] w-full h-[500px] max-h-[600px]  flex flex-col sm:flex-row items-center  sm:items-stretch overflow-hidden rounded-lg sm:rounded-none relative'>
        
        <div className='w-full sm:w-auto flex-row justify-center items-center'>
          <img src="./Images/Image.png" alt="" className='max-w-[665px] w-full max-h-[600px] sm:max-w-[665px] max-h-[320px] max-w-full' />
        </div>
        <div className='w-full sm:w-[300px] flex flex-col justify-center ml-0 sm:ml-18 text-center sm:text-start mt-4 sm:mt-0'>
          <p className='flex gap-2 text-[16px] font-medium justify-center sm:justify-start text-[10px]'>
            <img src="./Icons/trending.svg" alt="" />85% would make this again
          </p>
          <h1 className='text-[30px] sm:text-[45px] font-bold'
            style={{ fontFamily: '"Playfair Display", serif' }}>Mighty Super Cheesecake</h1>
          <p className='text-[16px] sm:text-[18px] font-Regular' 
            style={{ fontFamily: '"Playfair Display", serif' }}>Look no further for a creamy and ultra smooth classic cheesecake recipe! no one can deny its simple decadence.</p>
        </div>
        <div
          className='
            absolute right-4 bottom-4
            w-10 h-10 flex items-end justify-end
            sm:static sm:w-25 sm:h-auto sm:ml-18 sm:bg-transparent
            bg-white rounded-full shadow-lg
            transition-all
            sm:rounded-none sm:shadow-none
          '
        >
          <img src="./Icons/right.svg" alt="" className='w-10 h-10 sm:w-auto sm:h-auto' />
        </div>
      </div>
      <div className='flex flex-col mt-10'>
        <div className='flex flex-col  justify-between mb-4'>
          <h1 className='text-start text-[36px] font-bold'
          style={{ fontFamily: '"Playfair Display", serif' }}>Super Delicious</h1>
        <div className='flex flex-col sm:flex-row justify-between'>
          {Delicious.delicious.map((delicious) => (
            <div key={delicious.id} className='bg-white w-[350px] h-[331px] rounded-t-lg overflow-hidden mt-10'>
              <img src={delicious.image} alt={delicious.title} className='w-[350px] h-[263px] object-cover' />
              <div className='p-4'>
                <h2 className='text-lg font-semibold'>{delicious.title}</h2>
                <StarRating rating={delicious.rate} />
              </div>
            </div>
          ))}
        </div>
        </div>
        <div className='flex flex-col  justify-between mb-4 mt-10'>
          <h1 className='text-start text-[36px] font-bold'
          style={{ fontFamily: '"Playfair Display", serif' }}>Sweet Tooth</h1>
        <div className='flex flex-col sm:flex-row justify-between'>
          {Delicious.sweetToothItems.map((item) => (
            <div key={item.id} className='bg-white w-[350px] h-[331px] rounded-t-lg overflow-hidden mt-10'>
              <img src={item.image} alt={item.title} className='w-[350px] h-[263px] object-cover' />
              <div className='p-4'>
                <h2 className='text-lg font-semibold'>{item.title}</h2>
               <StarRating className="text-[#FF642F]" rating={item.rate} />
              </div>
            </div>
          ))}
        </div> 
        </div>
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
    </div>
      <div className='w-full'>
        <Letter className='w-full h-[610px]' />
      </div>
      <div className='w-full mt-10'>
        <FoodMenu />
      </div>
      <div className='w-full mt-10 '>
        <LatestRecipes  />
      </div>
    </div>
  )
}
