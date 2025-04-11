import React from 'react';
import { ImCross } from "react-icons/im";

const Bookmarked = ({marked, clearBookmark}) => {
    return (
        <div>
             
            <div className='border-1 rounded-2xl p-4 mx-4 mb-2 flex gap-2'>
                <div className=''><img className='w-20 h-18 border-2 rounded-xl' src={marked.image} alt="" /></div>
               <div className=''> 
               <p className='font-semibold'>{marked.title}</p> 
                <p>{marked.currentBidPrice}</p> 
                <p>Bids:{marked.bidsCount}</p>
                
               </div>
               <div>
               <button onClick={ ()=>clearBookmark(marked.id)} className=' mt-10 ml-10'><ImCross /></button>
               </div>

            </div>
            
        </div>
    );
};

export default Bookmarked;