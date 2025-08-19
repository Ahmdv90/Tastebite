import React from 'react'
import workers from '../MockData/Workers';
import { Facebook, Instagram, Twitter } from 'lucide-react';


export default function About() {
  return (
    <div className='max-w-[1210px] mx-auto px-4 py-10' style={{ fontFamily: '"Playfair Display", serif' }}>
        <div className=''>
            <div className='w-full'>
                <h1 className='text-2xl md:text-4xl font-bold mb-4'
                style={{ fontFamily: '"Playfair Display", serif' }}>About</h1>
            </div>
            <div className='border-b border-[#E3E3E3]'></div>

            <div className='flex flex-col mt-4'>
                <h1 className='text-3xl md:text-5xl lg:text-[60px] font-bold mb-2'>We’re a group of foodies who love cooking and the internet</h1>
                <img src="/Images/Donuts.png" alt="" className="w-full max-w-[400px] md:max-w-full mx-auto" />
                <p className='mt-4 text-base md:text-lg lg:text-[20px] font-regular font-light'>Food qualities braise chicken cuts bowl through slices butternut snack. Tender meat juicy dinners. One-pot low heat plenty of time adobo fat raw soften fruit. sweet renders bone-in marrow richness kitchen, fricassee basted pork shoulder. Delicious butternut squash hunk.</p>
            </div>

            <div className='flex flex-col lg:flex-row mt-10 lg:mt-34'>
                <div className='w-full lg:w-[529px] pr-0 lg:pr-2 mb-6 lg:mb-0'>
                    <h2 className='text-3xl md:text-5xl lg:text-[60px] font-bold mb-2'>Simple, Easy Recipes for all</h2>
                    <p className='w-full lg:w-[385px] text-base md:text-lg lg:text-[18px] text-start font-regular font-light'>Juicy meatballs brisket slammin' baked shoulder. Juicy smoker soy sauce burgers brisket. polenta mustard hunk greens. Wine technique snack skewers chuck excess. Oil heat slowly. slices natural delicious, set aside magic tbsp skillet, bay leaves brown centerpiece.</p>
                </div>
                <div className='w-full lg:w-1/2 pl-0 lg:pl-2 flex justify-center items-center'>
                   <img src="/Images/Rassbery.png" alt="" className="w-full max-w-[400px] md:max-w-[600px]" />
                </div>
            </div>

            <div className='mt-10 lg:mt-34'>
                <div>
                    <h1 className='text-3xl md:text-5xl lg:text-[60px] font-bold mb-2'>
                        An incredible team of talented chefs and foodies
                    </h1>
                </div>
                <div className='grid grid-cols-3 gap-4 md:flex md:flex-wrap md:gap-10 w-full mt-10 justify-center'>
                    {workers.map((worker) => (
                        <div key={worker.id} className='flex flex-col items-center w-[100px] md:w-[163px]'>
                            <img className='rounded-full w-[80px] h-[80px] md:w-[163px] md:h-[163px]' src={worker.image} alt="" />
                            <h3 className='text-center text-base md:text-[16px] font-medium'>{worker.name}</h3>
                            <p className='text-center text-xs md:text-[12px] text-gray-500 font-regular font-light'>{worker.role}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className='mt-10 lg:mt-34 w-full max-w-[665px]'>
                <h4 className='text-lg md:text-xl font-bold mb-2'>Operating from NYC, Dubai and London</h4>
                <p className='text-base md:text-lg lg:text-[16px] font-regular font-light'>Gastronomy atmosphere set aside. Slice butternut cooking home. Delicious romantic undisturbed raw platter will meld. Thick Skewers skillet natural, smoker soy sauce wait roux. slices rosette bone-in simmer precision alongside baby leeks. Crafting renders aromatic enjoyment.</p>
                <div className='border-b border-[#E3E3E3] mt-10'></div>
                <div className='flex gap-6 md:gap-10 mt-10 mb-20 md:mb-40  items-center flex-wrap'>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                        <Facebook className="w-6 h-6 md:w-8 md:h-6 hover:text-blue-600 transition-colors" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                        <Twitter className="w-6 h-6 md:w-8 md:h-6 hover:text-blue-400 transition-colors" />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <Instagram className="w-6 h-6 md:w-8 md:h-6 hover:text-pink-500 transition-colors" />
                    </a>
                </div>
            </div>
        </div>
    </div>
  )
} 