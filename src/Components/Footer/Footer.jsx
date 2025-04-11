import React from 'react';

const Footer = () => {
    return (
        <footer className='bg-white text-center mt-20 pb-15'>
            <a className="btn btn-ghost  text-2xl text-[#003EA4]">Auction <span className='text-[#FFD337] font-bold'>Gallery</span></a>
            <p className='font-normal text-xl mr-2'>Bid.<span className='mx-2'> Win.</span>  Own.</p>
            <p className='mt-3 text-xl mb-3'>Home <span className='mx-5'>Auctions</span> Categories <span className='ml-5'>How to works</span></p>
            <small className='text-sm mt-5'>© 2025 AuctionHub. All rights reserved.</small>
        </footer>
    );
};

export default Footer;