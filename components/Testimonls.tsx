"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";

const Testimonls = () => {
  return (
    <section className="padding-x padding-y">
      <div>name and buttons</div>
      <Swiper
        spaceBetween={50}
        slidesPerView={3}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
        className="flex content-stretch bg-red-400"
      >
        <SwiperSlide className="bg-green-300">
          <div className="bg-secondary h-full rounded-4xl p-5">
            <div className="aspect-16/10 w-full rounded-4xl bg-gray-600"></div>
            <div className="mt-5">
              <h2 className="text-dark-brown mb-2 text-3xl font-semibold">
                Anubhav
              </h2>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Commodi, nam hic vitae, voluptatibus at eius doloremque
              </p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="bg-secondary rounded-4xl p-5">
            <div className="aspect-16/10 w-full rounded-4xl bg-gray-600"></div>
            <div className="mt-5">
              <h2 className="text-dark-brown mb-2 text-3xl font-semibold">
                Anubhav
              </h2>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Commodi, nam hic vitae, voluptatibus at eius doloremque
                dignissimos impedit autem recusandae modi eaque suscipit optio?
                Accusamus ducimus magnam laboriosam rem deleniti?
              </p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="bg-secondary rounded-4xl p-5">
            <div className="aspect-16/10 w-full rounded-4xl bg-gray-600"></div>
            <div className="mt-5">
              <h2 className="text-dark-brown mb-2 text-3xl font-semibold">
                Anubhav
              </h2>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default Testimonls;
