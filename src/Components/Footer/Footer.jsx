import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { HashLink } from "react-router-hash-link"

const Footer = () => {
  return (
    <footer className="bg-zinc-200 py-20" id="contact">
      <div className=" flex flex-wrap gap-y-12 max-w-9/10 mx-auto px-10">
        <div className="flex-1 basis-75">
          <HashLink smooth to="/#" className="text-3xl font-bold">
            Gr<span className="text-orange-500 uppercase">o</span>cify
          </HashLink>
          <p className="text-zinc-800 mt-6 max-w-87.5">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
          <p className="text-zinc-800 mt-6 ">2025 &copy; All Right Reserve</p>
        </div>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 font-bold text-2xl">Company</h5>
          </li>
          <li className="mt-6">
            <HashLink className="text-zinc-800 hover:text-orange-500" smooth to="/#about">
              About Us
            </HashLink>
          </li>
          <li className="mt-6">
            <a className="text-zinc-800 hover:text-orange-500" href="#">
              FAQs
            </a>
          </li>
          <li className="mt-6">
            <a className="text-zinc-800 hover:text-orange-500" href="#">
              Phone:(212) 555-0101
            </a>
          </li>
        </ul>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 font-bold text-2xl">Support</h5>
          </li>
          <li className="mt-6">
            <a className="text-zinc-800 hover:text-orange-500" href="#">
              Support Center
            </a>
          </li>
          <li className="mt-6">
            <HashLink className="text-zinc-800 hover:text-orange-500" smooth to="/#testimonials">
             Feedback
            </HashLink>
          </li>
          <li className="mt-6">
            <a className="text-zinc-800 hover:text-orange-500" href="#">
              Contact Us
            </a>
          </li>
        </ul>
        <div className="flex-1">
          <h5 className="text-zinc-800 text-2xl  font-bold">Stay Connected</h5>
          <p className="mt-6 text-zinc-600">
            Question or Feedback? <br/>
            We would love to hear from you.

          </p>

        <div className="flex bg-white p-1 rounded-lg mt-6">
          <input type="email" name="email" id="email" autoComplete="off" placeholder="Email Address"  className="h-[5vh] flex-1 pl-4 focus:outline-none " />
          <button className="bg-linear-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-700 cursor-pointer">
            <IoIosArrowForward />
          </button>

        </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
