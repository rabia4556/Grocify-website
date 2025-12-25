import React from "react";
import Heading from "../Category/Heading";
import { useState } from "react";
import ProductList from "../Productlist/Productlist";
import Cards from "../Cards/Cards";
import { Link } from "react-router-dom";

const Product = () => {
  const categories = [
    "All",
    "Fruits",
    "Vegetables",
    "Dairy",
    "Meat",
    "SeaFood",
  ];
  const [ActiveTab, setActiveTab] = useState("All");

  const filtereditems =
    ActiveTab === "All"
      ? ProductList
      : ProductList.filter((item) => item.category === ActiveTab);

  const renderCards = filtereditems.slice(0, 8).map((product) => {
    return (
      <Cards image={product.image} name={product.name} price={product.price} />
    );
  });

  return (
    <>
      <section>
        <div className="max-w-9/10 mx-auto px-10 py-20">
          <Heading highlight="Our" Content="Products" />
        </div>
        {/* Tabs */}
        <div className=" flex  flex-wrap gap-3 justify-center mt-10 ">
          {categories.map((category) => {
            return (
              <button
                key={category}
                className={` px-5 py-5 text-lg rounded-lg cursor-pointer
                             ${
                               ActiveTab === category
                                 ? "bg-linear-to-b from-orange-400 to-orange-500 text-white"
                                 : "bg-zinc-200"
                             }`}
                onClick={() => setActiveTab(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
        {/* Productlist */}
        <div className="grid  grid-cols-1 md:grid-cols-4 gap-9 mt-20 max-w-9/10 mx-auto px-10 py-10">
          {renderCards}
        </div>
        <div className="mt-15 mx-auto w-fit">
          <Link
            className="bg-linear-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer"
            to="/allproducts"
          >
            View All
          </Link>
        </div>
      </section>
    </>
  );
};

export default Product;
