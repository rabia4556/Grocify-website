import React from 'react'
import Button from '../Button/Button'
import freshfruits from '../../assets/fresh-fruits.png'

const Discount = () => { 
  return (
 <>
 <section className='my-10 '>
  <div className=' md:bg-transparent bg-zinc-200   flex md:flex-row flex-col w-9/10 mx-auto px-10 py-10 bg-no-repeat bg-right bg-contain
                ' style={{
                  backgroundImage: window.innerWidth >= 768 ? `url(${freshfruits})` : "none" ,
                }} >
        <span className='md:text-9xl text-6xl text-orange-500 font-bold transform md:-rotate-90 h-fit md:self-center'> 20%</span>
        <div className='max-w-\[700px\]'>
            <h3 className='md:text-7xl text-4xl text-zinc-800 font-bold'>First Order Discount!</h3>
            <p className='text-zinc-800 my-6'> 
              Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed.
            </p>
            <Button content="Get a Discount"/>
        </div>
    </div>
 </section>
 </>
  )
}

export default Discount
