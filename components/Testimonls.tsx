"use client";

const testimonials = [
  {
    id: 1,
    name: "Ananya Sharma",
    role: "Startup Founder, Delhi",
    image: "/images/testimonial-1.jpg",
    message:
      "Working with Render Mint was a fantastic experience. They automated our lead ",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Marketing Manager, Mumbai",
    image: "/images/testimonial-2.jpg",
    message:
      "The website they built for our brand is both beautiful and fast. Their design sense and technical expertise are on another level!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Carter",
    role: "Product Designer, UK",
    image: "/images/testimonial-3.jpg",
    message:
      "Their automation setup using n8n and AI tools streamlined our workflow completely. The team was professional and always available for support.",
    rating: 4.8,
  },
  {
    id: 4,
    name: "Mohit Jain",
    role: "E-commerce Owner",
    image: "/images/testimonial-4.jpg",
    message:
      "Render Mint built a custom AI chatbot for our store that increased customer engagement by 40%. Highly recommended!",
    rating: 5,
  },
  {
    id: 5,
    name: "Sara Lee",
    role: "Creative Director, Singapore",
    image: "/images/testimonial-none.png",
    message:
      "They understood our brand vision perfectly and delivered an amazing CGI video that impressed our clients.",
    rating: 4.9,
  },
];

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import SectionTitle from "./common/SectionTitle";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { Autoplay } from "swiper/modules";

const Testimonls = () => {
  return (
    <section className="padding-x padding-y">
      <div className="relative">
        <div className="flex items-center justify-between">
          <SectionTitle title="Testimonials & Success Stories" />
          {/* button container  */}
          <div className="relative z-20 flex gap-x-6">
            <button
              className="custom-main-prev-button ring-dark-brown text-dark-brown hover:bg-secondary mb-7 flex size-11 cursor-pointer items-center justify-center rounded-full ring-2 transition-all duration-300 ease-in-out hover:ring-0"
              aria-label="Previous slide"
            >
              <FaArrowLeft />
            </button>
            <button
              className="custom-main-next-button ring-dark-brown text-dark-brown hover:bg-secondary mb-7 flex size-11 cursor-pointer items-center justify-center rounded-full ring-2 transition-all duration-300 ease-in-out hover:ring-0"
              aria-label="Next slide"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
        <Swiper
          spaceBetween={50}
          slidesPerView={1}
          speed={1200}
          loop={true}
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
          modules={[Navigation, Autoplay]}
          navigation={{
            nextEl: ".custom-main-next-button",
            prevEl: ".custom-main-prev-button",
          }}
          className="testimonials-swiper pt-3!"
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-secondary flex h-full w-full flex-col rounded-4xl p-7">
                <div className="aspect-16/10 w-full overflow-hidden rounded-4xl bg-gray-600">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={1920}
                    height={1200}
                    className="h-full w-full object-cover object-[50%_30%]"
                  />
                </div>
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
      </div>
    </section>
  );
};

export default Testimonls;
