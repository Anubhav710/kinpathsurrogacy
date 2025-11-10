"use client";

const testimonials = [
  {
    id: 1,
    name: "Ananya Sharma",
    role: "Startup Founder, Delhi",
    image: "/images/testimonials/ananya.jpg",
    message:
      "Working with Render Mint was a fantastic experience. They automated our lead ",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Marketing Manager, Mumbai",
    image: "/images/testimonials/rahul.jpg",
    message:
      "The website they built for our brand is both beautiful and fast. Their design sense and technical expertise are on another level!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Carter",
    role: "Product Designer, UK",
    image: "/images/testimonials/emily.jpg",
    message:
      "Their automation setup using n8n and AI tools streamlined our workflow completely. The team was professional and always available for support.",
    rating: 4.8,
  },
  {
    id: 4,
    name: "Mohit Jain",
    role: "E-commerce Owner",
    image: "/images/testimonials/mohit.jpg",
    message:
      "Render Mint built a custom AI chatbot for our store that increased customer engagement by 40%. Highly recommended!",
    rating: 5,
  },
  {
    id: 5,
    name: "Sara Lee",
    role: "Creative Director, Singapore",
    image: "/images/testimonials/sara.jpg",
    message:
      "They understood our brand vision perfectly and delivered an amazing CGI video that impressed our clients.",
    rating: 4.9,
  },
];

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import SectionTitle from "./common/SectionTitle";

const Testimonls = () => {
  return (
    <section className="padding-x padding-y">
      <SectionTitle title="Testimonials & Success Stories" />

      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
        }}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
        className="testimonials-swiper"
      >
        {testimonials.map((item) => (
          <SwiperSlide>
            <div className="bg-secondary flex h-full w-full flex-col rounded-4xl p-7">
              <div className="aspect-16/10 w-full rounded-4xl bg-gray-600"></div>
              <div className="mt-5">
                <h2 className="text-dark-brown mb-2 text-3xl font-semibold">
                  {item.name}
                </h2>
                <p className="text-dark-brown text-lg">{item.message}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonls;
