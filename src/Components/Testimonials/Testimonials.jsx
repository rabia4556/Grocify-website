import React from "react";
import Heading from "../Category/Heading";
import { Swiper, SwiperSlide } from "swiper/react";
// import required modules
import { Navigation } from "swiper/modules";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import customer1 from "../../assets/customer1.jpg";
import customer2 from "../../assets/customer2.jpg";
import customer3 from "../../assets/customer3.jpg";
import customer4 from "../../assets/customer4.jpg";
import customer5 from "../../assets/customer5.jpg";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const Testimonials = () => {
  return (
    <section  id="feedback">
      <div className="w-9/10 mx-auto px-10 py-20 ">
        <Heading highlight="Customers" Content="Saying" />
        <div className="flex justify-end py-5 gap-x-3">
          <button className="custom-prev text-2xl text-zinc-800  rounded-lg flex justify-center items-center bg-zinc-100 w-11 h-11 hover:bg-linear-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            <IoIosArrowBack />
          </button>
          <button className="custom-next text-2xl text-zinc-800 rounded-lg flex justify-center items-center bg-zinc-100 w-11 h-11 hover:bg-linear-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {reviews.map((item) => {
            return (
              <SwiperSlide className="bg-zinc-100 rounded-lg p-8 mt-2 min-h-70" key={item.id} >
                <div className="flex items-center gap-5">
                  <div className="w-15 h-15 bg-red-300 rounded-full outline-2 outline-orange-500 outline-offset-4 overflow-hidden"> 
                    <img src={item.image} alt="customers" className="w-full h-full" />
                  </div>

                  <div>
                    <h5 className="text-zinc-800 text-xl font-bold">
                      {item.name}
                    </h5>
                    <p className="text-zinc-600">{item.proffession}</p>
                    <span className="flex text-yellow-400 mt-2 text-xl gap-1">
                      {Array.from({ length: item.rating }, (_, index) => {
                        return <FaStar key={index} />;
                      })}
                    </span>
                  </div>
                </div>

                <div className="mt-4 ">
                  <p className="text-zinc-600">{item.review}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;

const reviews = [
  {
    id: 1,
    name: "Emily Johnson",
    proffession: "Food Blogger",
    rating: 3,
    review:
      "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!",
    image: customer1,
  },
  {
    id: 2,
    name: "David Smith",
    proffession: "Chef",
    rating: 4,
    review:
      "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended! ",
    image: customer2,
  },
  {
    id: 3,
    name: "Alya Zahra",
    proffession: "Model",
    rating: 5,
    review:
      "Shopping online with FreshBasket has saved me so much time. I trust them for my family's weekly groceries—always fresh, affordable, and reliable.",
    image: customer3,
  },
  {
    id: 4,
    name: "Carlos Mendes",
    proffession: "Fitness Coach",
    rating: 3,
    review:
      "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
    image: customer4,
  },
  {
    id: 5,
    name: "Natcha Phongchai",
    proffession: "Nutritionist",
    rating: 4,
    review:
      "FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.",
    image: customer5,
  },
];
