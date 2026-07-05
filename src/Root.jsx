import React from 'react';
import { Outlet } from 'react-router-dom';
import Navber from './Components/Navber';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';

const Root = () => {
    return (
        <div className='text-zinc-600 bg-white font-poppins '>
            <ScrollToTop></ScrollToTop>
            <Navber></Navber>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;