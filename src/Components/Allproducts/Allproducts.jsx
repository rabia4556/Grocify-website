import React from 'react'
import Categorypage from '../Categorypage/Categorypage'
import bgAllbanner from '../../assets/all-banner.jpg';

const Allproducts = () => {
  return (
    <div>
   <Categorypage title="All Products" bgImage={bgAllbanner}  categories={["All"]}/>
    </div>
  )
}

export default Allproducts;
