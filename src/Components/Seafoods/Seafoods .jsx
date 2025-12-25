import React from 'react'
import Banner from '../Banner/Banner'
import Categorypage from '../Categorypage/Categorypage'
import bgSeafoods from '../../assets/seafood-banner.jpg'

const Seafoods  = () => {
  return (
    <div>
     <Categorypage title="Meat & SeaFood" bgImage={bgSeafoods}   categories={['Meat','SeaFood']}/>
    </div>
  )
}

export default Seafoods 
