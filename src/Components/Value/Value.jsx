import React from "react";
import Heading from "../Category/Heading";
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import Basket from "../../assets/basket-full-vegetables.png";

const Value = () => {
  const LeftValues = Values.slice(0, 2).map((items) => {
    return (
      <div
        className="flex md:flex-row-reverse items-center gap-7 "
        key={items.id}
      >
        <div>
          <span className=" flex  justify-center items-center text-3xl text-white bg-linear-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">
            {items.icon}
          </span>
        </div>

        <div className="md:text-right">
          <h3 className="text-zinc-800 text-3xl font-bold">{items.title}</h3>
          <p className="text-zinc-600 mt-2">{items.para}</p>
        </div>
      </div>
    );
  });

  const RightValues = Values.slice(2).map((items) => {
    return (
      <div className="flex items-center gap-7" key={items.id}>
        <div>
          <span className=" flex  justify-center items-center text-3xl text-white bg-linear-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">
            {items.icon}
          </span>
        </div>

        <div className="">
          <h3 className="text-zinc-800 text-3xl font-bold">{items.title}</h3>
          <p className="text-zinc-600 mt-2">{items.para}</p>
        </div>
      </div>
    );
  });

  return (
    <section id="value" >
      <div className=" max-w-9/10 mx-auto px-10 py-10 ">
        <div >
          <Heading highlight="Our" Content="Values" />
        </div>

        <div className="flex md:flex-row flex-col gap-15 md:gap-5 mt-15">
          {/* Leftvalues */}
          <div className="md:min-h-100 gap-10  flex flex-col justify-between">
            {LeftValues}
          </div>

          <div className=" md:flex w-1/2 hidden">
            <img src={Basket} alt="Basket" />
          </div>

          {/* Right values */}
          <div className="md:min-h-100 gap-10 flex flex-col justify-between">
            {RightValues}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Value;

const Values = [
  {
    id: 1,
    title: "Trust",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaHeart />,
  },

  {
    id: 2,
    title: "Always Fresh",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaLeaf />,
  },

  {
    id: 3,
    title: "Food Safety",
    para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaSeedling />,
  },

  {
    id: 4,
    title: "100% Organic",
    para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaShieldAlt />,
  },
];
