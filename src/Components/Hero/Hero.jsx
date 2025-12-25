import React from 'react'
import grocery from '../../assets/grocery.png'
import Button from '../Button/Button'
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
 import ButtonforRender from '../ButtonforRender/ButtonforRender'


const Hero = () => {
  const navigate= useNavigate();
  return (
    <section id='home'>
      <div className='  max-w-9/10 mini-h-screen mx-auto px-10  flex md:flex-row flex-col items-center md:pt-25 pt-35'>
        {/* hero content */}
        <div className='flex-1'>
          <span className='bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full'>Export Best Quality... </span>
          <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-4'>
            Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span><br/> In Your City
          </h1>
          <p className='text-zinc-600 md:text-lg text-md max-w-132.5 mt-5 mb-10'>Bred for a high content of beneficial substances. Our products are all fresh and healthy.</p>
          
          <ButtonforRender content="Shop Now" onClick={()=>navigate("/allproducts")}/>
          
        </div>

        {/* hero image */}
        <div className='flex-1'>
          <img src={grocery} alt="Hero image" />
        </div>
      </div>


    </section>
  )
}

export default Hero
