import React from 'react'
import Categorypage from '../Categorypage/Categorypage'
import bgFruits from '../../assets/fruits-banner.jpg'
import { useNavigate } from 'react-router-dom'
 import ButtonforRender from '../ButtonforRender/ButtonforRender'

const Fruits = () => {
  const navigate= useNavigate();
  return (
    <div>
      <Categorypage title="Fruits & Veggies" bgImage={bgFruits}  categories={['Fruits', 'Vegetables']}/>
       <ButtonforRender content="Shop Now" onClick={()=>navigate("/fruits")}/>
      
    </div>
    
  )
}

export default Fruits
