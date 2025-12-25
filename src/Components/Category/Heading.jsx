import React from 'react'
const Heading = (props) => {


    
    return (
        <>
         

            <div className="text-center">
                <h1 className=" text-zinc-800 md:text-5xl text-[2.5rem] font-bold">
                    <span className="text-orange-500">{props.highlight}</span>{" "}
                    <span className=" text-zinc-800 relative inline-block">
                        {props.Content}
                        <span className="absolute left-0 right-0 h-1 bg-orange-400 -bottom-3 rounded-full"></span>
                    </span>
                </h1>
            </div>
        </>

    )
}

export default Heading;
