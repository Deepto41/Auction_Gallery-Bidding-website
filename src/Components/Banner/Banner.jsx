import React from 'react';



const Banner = () => {
    return (
        <div className=' bg-cover bg-[url("/Public/Banner-min.jpg")] bg-center h-screen'>
        
         <h1 className='text-[#FFFFFF] font-semibold text-5xl pt-40 pl-22'>Bid on Unique Items from <br /> Around the World</h1>

         <p className='text-[#bfbebe] pl-22 mt-4 font-light text-2xl'>Discover rare collectibles, luxury goods, and vintage <br /> treasures in our curated auctions</p>
         <button className='bg-white mt-6 font-medium ml-22 px-6 rounded-3xl py-3'>Explore Auctions</button>


        </div>
    );
};

export default Banner;