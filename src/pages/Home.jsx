import React from 'react';
import Hero from '../components/Hero';
import NewArrivals from '../components/NewArrivals';
import About from '../components/About';
import PopularProducts from '../components/PopularProducts';
import Testimonials from '../components/Testimonials';
const Home=()=>{
    return(
        <>
            <Hero/>
            <NewArrivals/>
            <About/>
            <PopularProducts/>
            <Testimonials/>
        </>
    )
}
export default Home;