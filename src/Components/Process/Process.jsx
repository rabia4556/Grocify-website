import React from 'react'
import Heading from '../Category/Heading'
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { PiFactory, PiPlant, } from "react-icons/pi";
import { BsTruck } from 'react-icons/bs';
import { SlBadge } from "react-icons/sl";

const Process = () => {

    const renderSteps = step.map(items => {
        return (
            <div className={`flex-1 ${items.id % 2 === 0 ? "md:-mt-100" : "" }`} >
                <span className=' flex justify-center items-center w-18 h-18 text-8xl bg-zinc-800 text-white rounded-full  outline-offset-7 outline-zinc-800 outline-dashed mx-auto '>{items.number}</span>
                
                <div className='flex  flex-1 not-odd:items-center gap-x-5 mt-10' >

                    <span className='flex justify-center items-center text-3xl w-15 h-15 rounded-full bg-linear-to-b from-orange-400 to-orange-500 text-white '>{items.icon}</span>

                    <div className='flex-1 '>
                        <h4 className='text-zinc-800 text-2xl font-bold '>{items.title}</h4>
                        <p className='text-zinc-600 mt-2'>{items.para}</p>
                    </div>

                </div>
            </div>
        )
    })



    return (
        <>
            <section className=' w-9/10 mx-auto px-10 py-10' id='process'> 
                <div >
                    <div className=' mr-auto w-fit'>
                        <Heading highlight="Our" Content="Process" />
                    </div>
                </div>

                {/* process Steps */}
                <div className='flex flex-wrap gap-y-17 items-center justify-center md:mt-20 mt-10 md:pt-40 '>
                    {renderSteps}
                </div>

            </section>
        </>
    )
}

export default Process;

const step = [
    {
        id: 1,
        number: <TbCircleNumber1Filled />,
        title: "Sourcing",
        para: "It is a long established fact that a reader",
        icon: <PiPlant />,
    },
    {
        id: 2,
        number: <TbCircleNumber2Filled />,
        title: "Manufacturing",
        para: "It is a long established fact that a reader",
        icon: <PiFactory />,
    },
    {
        id: 3,
        number: <TbCircleNumber3Filled />,
        title: "Quality Control",
        para: "It is a long established fact that a reader",
        icon: <SlBadge />,
    },
    {
        id: 4,
        number: <TbCircleNumber4Filled />,
        title: "Logistics",
        para: "It is a long established fact that a reader",
        icon: <BsTruck />,
    },








]
