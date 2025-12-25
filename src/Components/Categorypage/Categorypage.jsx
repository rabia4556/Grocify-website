import React from 'react'
import Banner from '../Banner/Banner'
import Productlist from '../Productlist/Productlist'
import Cards from '../Cards/Cards'

const Categorypage = ({title, bgImage, categories=[]}) => {

let filtereditems = categories.includes("All") 
? Productlist:
Productlist.filter(item => categories.includes(item.category))



 const renderProducts= filtereditems.map(product=>{
    return (
        <Cards image={product.image}  name={product.name} price={product.price}/>
    )
 })



  return (
    <div>
      <Banner title= {title} bgImage={bgImage}/>
      <div className='grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-9/10 mx-auto px-10 '>
        {renderProducts}
      </div>
    </div>
  )
}

export default Categorypage
