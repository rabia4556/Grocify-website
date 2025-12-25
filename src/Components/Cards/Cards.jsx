import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Cards = ({image,name,price}) => {
    return (
        <>
            <div className='bg-zinc-100 p-5 rounded-xl '>

                 {/* card Icons */}
                <div className='flex justify-between'>
                    <span className='text-3xl text-zinc-300'>
                        <FaHeart />
                    </span>
                    <button className='bg-linear-to-b from-orange-400 to-orange-500 rounded-lg py-3 px-4  text-white'>
                        <FaPlus />
                    </button>
                </div>
                {/* card image */}

                <div className='w-full h-50 '>
                    <img src={image}  className='w-full h-full mx-auto object-contain'/>
                </div>

                {/* card content */}
                <div  className='text-center'>
                    <h3 className='text-2xl semi-bold'>{name}</h3>
                    <p  className='text-2xl font-bold mt-4 mb-3'>${price.toFixed(2)}</p>
                    <Button  content="Shop Now"/>
                </div>
            </div>

        </>

    )
}

export default Cards
