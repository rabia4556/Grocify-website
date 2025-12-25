import React, { useState,useEffect } from 'react'
import { GoHeart } from "react-icons/go";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { IoSearch } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb"; 
import { TbMenu3 } from "react-icons/tb";
import { Link} from 'react-router-dom'
import { HashLink } from 'react-router-hash-link';


const Navbar = () => {
const [Showmenu, setShowmenu] = useState(false)
const [isScrolled, setisScrolled] = useState(false)


const toggleMenu=()=>{
  setShowmenu( !Showmenu)
}

 useEffect(() => {
 
const handlescroll=()=>{
  setisScrolled(window.scrollY > 10)
}

 window.addEventListener("scroll", handlescroll);

   return () => {
      window.removeEventListener("scroll", handlescroll)
   }
 }, [])
 



  return (
    <>
      <header className={` bg-white fixed top-0  right-0 left-0 z-50 ${isScrolled? "drop-shadow-[0_4px_25px_rgba(0,0,0,0.5)]" : ""}`}>
        <navbar className=" max-w-9/10 mx-auto px-10 md:min-h-[12vh] h-[12vh] flex justify-between items-center">
          {/* logo */}
          <Link to='/' className='text-3xl font-bold'>
            Gr<span className='text-orange-500 uppercase'>o</span>cify
          </Link>

          {/* Desktop Menu */}
          <ul className='md:flex items-center gap-x-15 hidden'>
            <li>
              <HashLink smooth to='/#home' className='font-semibold tracking-wider  text-orange-800'>Home</HashLink>
            </li>
            <li>
              <HashLink smooth to='/#value' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</HashLink>
            </li>
            <li>
              <HashLink smooth to='/#process' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</HashLink>
            </li>
            <li>
              <HashLink smooth to='/#contact' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</HashLink>
            </li>
            <li>
              <HashLink smooth to='/#feedback' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Feedback</HashLink>
            </li>
          </ul>
          {/* Nav Action */}
          <div className='flex items-center gap-x-5'>
            {/* input field */}
            <div className='md:flex p-1 border-2 border-orange-500 rounded-full hidden'>
              <input name='text' id='text' type='text' placeholder='Search...' autoComplete='off'
                className='flex-1 h-[5vh] px-3 focus: outline-none' />
              <button className='bg-linear-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                <IoSearch />
              </button>

            </div>
            <a href='#' className='text-2xl  text-zinc-800'>
              <GoHeart />
            </a>
            <a href='#' className='text-2xl  text-zinc-800'>
              <RiShoppingBag4Fill />
            </a>
            {/* Hamburger */}
            <a href='#' className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
              {Showmenu ?  <TbMenu3 /> : <TbMenu2 />}
            </a>
          </div>
          {/* Mobile Menu */}
          <ul className={`flex  flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl shadow-xl rounded-xl p-10 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2  transition-all duration-500 ${Showmenu? 'left-1/2':""}`}>
            <li>
              <a href='#' className='font-semibold tracking-wider  text-orange-800'>Home</a>
            </li>
            <li>
              <a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
            </li>
            <li>
              <a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
            </li>
            <li>
              <a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a>
            </li>
            <li>
              <a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Feedback</a>
            </li>

            <li className='flex p-1 border-2 border-orange-500 rounded-full md:hidden'>
              <input name='text' id='text' type='text' placeholder='Search...' autoComplete='off'
                className='flex-1 h-[5vh] px-3 focus: outline-none' />
              <button className='bg-linear-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                <IoSearch />
              </button>
            </li>
          </ul>
        </navbar>
      </header>
    </>
  )
}

export default Navbar
