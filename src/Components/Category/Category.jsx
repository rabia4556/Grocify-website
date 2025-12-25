import React from "react";
import Heading from "./Heading";
import FruitsCat from "../../assets/fruits-and-veggies.png";
import SeafoodCat from "../../assets/meat-and-seafood.png";
import DairyCat from "../../assets/dairy-and-eggs.png";
import { Link } from "react-router-dom";
import Button from "../Button/Button";

const Category = () => {
  const renderCards = category.map((card) => {
    return (
      <div className="flex-1 basis-75" key={card.id}>
        {/* card image */}
        <div className=" w-full min-h-[30vh] relative -mb-10">
          <img src={card.image} className="absolute bottom-0" />
        </div>
        {/* card content */}
        <div className=" bg-zinc-100 pt-17 p-8 rounded-xl ">
          <h3 className="tex-zinc-800 text-3xl font-bold">{card.title}</h3>
          <p className="text-zinc-800 mt-3 mb-9">{card.description}</p>
          {/* <Link
          
            className="bg-linear-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer"
            to={card.path}
          >
            See All
          </Link> */}
          <Link to={card.path}>
            <Button content="See All" />
          </Link>
        </div>
      </div>
    );
  });

  return (
    <section className="max-w-9/10 mx-auto px-10">
      <div className=" py-10">
        <Heading highlight="Shop by" Content="Category" />
      </div>

      {/* category cards */}
      <div className="flex  flex-wrap gap-10 md:mt-15 mt-10">{renderCards}</div>
    </section>
  );
};

export default Category;

const category = [
  {
    id: 1,
    title: "Fruits & veggies",
    description:
      "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
    image: FruitsCat,
    path: "/fruits",
  },

  {
    id: 2,
    title: "Dairy & Eggs",
    description:
      "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.",
    image: DairyCat,
    path: "/dairy",
  },

  {
    id: 3,
    title: "Meat & SeaFood",
    description:
      "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.",
    image: SeafoodCat,
    path: "/Seafoods",
  },
];
