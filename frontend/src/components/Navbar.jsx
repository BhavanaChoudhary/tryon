import React from 'react';
import logo from '../assets/images/logo.png';

const Navbar = () => {
    return (
        <div className='flex justify-between bg-blue-700 p-3'>
            <div>
                <img className='h-12 w-12' src={logo} alt='logo' />
            </div>
            <div>
                <input 
                    type='text' 
                    placeholder='Search Walmart' 
                    className='border-2 bg-white h-10 px-5 pr-16 rounded-2xl text-sm focus:outline-none' 
                />
            </div>
            <div >
                {/* Removed Clerk auth buttons as per user request */}
            </div>
        </div>
    );
};

export default Navbar;
