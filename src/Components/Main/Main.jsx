import React, { use, useState } from 'react';
import { CiHeart } from "react-icons/ci";
import { IoMdHeartEmpty } from "react-icons/io";
import Bookmarked from '../Bookmarked/Bookmarked';
import { toast } from 'react-toastify';



const Main = ({fetchData}) => {
    const alldata =use(fetchData);





    const [bookmarked,setBookmarked]=useState([])
    const handleBookmark=(row)=>{
       setBookmarked([...bookmarked,row]);
       clearBookmark(id);
      
    }


const clearBookmark=(id)=>{
  const remain= bookmarked.filter(marked=>marked.id!==id);
 setBookmarked(remain);
}

    
    return (
     <div className=' bg-blue-100 '>
           <div className='w-11/12 mx-auto pt-10 '>
          <h2 className='text-[#0E2954] font-medium text-3xl pt-5'>Active Auctions</h2>
          <p className='font-normal text-xl mt-4'>Discover and bid on extraordinary items</p>
        </div>
         


         <div className=' flex   gap-4 mx-auto w-11/12 mt-6'>
        

            <div className='left content w-[70%]'>

            <div className="overflow-x-auto bg-white rounded-2xl mb-20">
  <table className="table">
    {/* head */}
    <thead className=''>
      <tr className=''>
        <th>Items</th>
        <th className=''></th>
        <th>Current Bid</th>
        <th className='mr-3'>Time Left</th>
       
        <th>Bid Now</th>
      </tr>
    </thead>
    <tbody>
      {
        alldata.map((row,index)=>(
            <tr key={index}>
                <td><img className='w-14 h-14' src={row.image} alt="" /></td>
                <td className='text-lg text-[#0E2954] '>{row.title}</td>
                <td className='pl-10 font-bold text-[#0E2954] '>{row.currentBidPrice}</td>
                <td className='mr-10 font-bold text-[#0E2954] ' >{row.timeLeft}</td>
                
            
                <td  className='pl-10 '>   <button  onClick={()=>handleBookmark(row)}  className='text-2xl  font-extrabold text-[#0E2954] country '><IoMdHeartEmpty /></button><></></td>
                
              
            </tr>
      ))}
      
    
      
    </tbody>
  </table>
</div>

            </div>






            <div className='right content bg-white w-[30%]   py-4 rounded-xl mb-98'>
              <div className='flex items-center justify-center gap-1 py-3 rounded-xl'>
              <h2 className='text-3xl'><CiHeart/></h2>
              <h1 className='text-[#0E2954] text-3xl font-medium text-center items-center'>Favorite Items</h1>
              </div>
                <hr />
                <div className=''>
                  
                <p className='text-center font-medium text-xl mt-4'>No favorites yet</p>
                <p className='text-center mt-4  text-lg mb-3 '> Click the heart icon on any item <br /> to add it to your favorites</p>
                </div>

                {
                  bookmarked.map(marked=><Bookmarked marked={marked}  clearBookmark={ clearBookmark}></Bookmarked>)
                  }
              
                <hr />

                <div className='flex justify-between items-center mt-3'>
                <p className='text-xl pl-4 font-semibold'>Total bids Amount</p>
                <p className='font-bold text-xl pr-4'>$0000</p>
                </div>
             
                
            </div>
          

         </div>


     </div>
    );
};

export default Main;