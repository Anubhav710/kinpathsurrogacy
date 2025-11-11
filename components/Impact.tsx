import React from "react";
import SectionTitle from "./common/SectionTitle";
const ctaData = [
  {
    title: "Babies Born",
    value: 220,
    suffix: "+",
  },
  {
    title: "Active Cases",
    value: 102,
  },
  {
    title: "Countries Represented",
    value: 46,
  },
  {
    title: "Embryo Transfers (Average per successful birth)",
    value: 2.5,
  },
  {
    title: "Surrogacy Countries",
    value: 12,
  },
  {
    title: "Years of Experience",
    value: 11,
    suffix: "+",
  },
];

const Impact = () => {
  return (
    <section>
      {/* container  */}
      <div className="overflow-hidden rounded-4xl bg-[url('/images/cta.webp')] bg-cover bg-center bg-no-repeat sm:rounded-[3.5rem]">
        <div className="padding-x padding-y bg-black/35 text-white">
          <SectionTitle title="Our Impact in Numbers" isGray />
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {/* Large Box one  */}
            <div className="hidden w-full lg:block">
              <div className="my-7 w-full border-b-white/25 py-7 sm:border-r-4 sm:border-r-white/50 lg:my-10">
                <p className="text-secondary invisible text-5xl font-bold">
                  220
                </p>
                <p className="text-brown-primary invisible mt-20 font-semibold">
                  Babies Born
                </p>
              </div>
              <div className="h-1 w-full bg-white/50 sm:w-[90%]"></div>
            </div>
            {/* Box one  */}
            <div className="w-full">
              <div className="my-7 w-full border-b-white/25 py-7 sm:border-r-4 sm:border-r-white/50 lg:my-10 lg:pl-10">
                <p className="text-secondary text-5xl font-bold">220 +</p>
                <p className="text-brown-primary mt-20 font-semibold">
                  Babies Born
                </p>
              </div>
              <div className="h-1 w-full bg-white/50 sm:w-[90%] lg:mx-auto"></div>
            </div>
            {/* Box Two  */}
            <div className="w-full">
              <div className="my-7 w-full py-7 max-sm:border-b-white/25 sm:pl-10 lg:my-10">
                <p className="text-secondary text-5xl font-bold">102</p>
                <p className="text-brown-primary mt-20 font-semibold">
                  Active Case
                </p>
              </div>
              <div className="ml-auto h-1 w-full bg-white/50 sm:w-[90%]"></div>
            </div>
            {/* Large Box Two  */}
            <div className="hidden w-full lg:block">
              <div className="my-7 w-full border-b-white/25 py-7 sm:border-r-4 sm:border-r-white/50 lg:my-10">
                <p className="text-secondary text-5xl font-bold">46</p>
                <p className="text-brown-primary mt-20 font-semibold">
                  Counteries Represented
                </p>
              </div>
              <div className="h-1 w-full bg-white/50 sm:w-[90%]"></div>
            </div>

            {/* Box Three  */}
            <div className="w-full">
              <div className="my-7 w-full border-r-white/50 py-7 max-sm:border-b-white/25 sm:border-r-4 lg:my-10 lg:pl-10">
                <p className="text-secondary text-5xl font-bold">2.5</p>
                <p className="text-brown-primary mt-20 font-semibold">
                  Embryo Transfers
                </p>
              </div>
              <div className="h-1 w-full bg-white/50 sm:w-[90%] lg:mx-auto"></div>
            </div>
            {/* Box Four  */}
            <div className="w-full">
              <div className="my-7 w-full py-7 max-sm:border-b-white/25 sm:pl-10 lg:my-10">
                <p className="text-secondary text-5xl font-bold lg:invisible">
                  220
                </p>
                <p className="text-brown-primary mt-20 font-semibold lg:invisible">
                  Babies Born
                </p>
              </div>
              <div className="ml-auto h-1 w-full bg-white/50 sm:w-[90%]"></div>
            </div>

            {/* Large Box Three  */}
            <div className="hidden w-full lg:block">
              <div className="my-7 w-full border-b-white/25 py-7 sm:border-r-4 sm:border-r-white/50 lg:my-10">
                <p className="text-secondary invisible text-5xl font-bold">
                  220
                </p>
                <p className="text-brown-primary invisible mt-20 font-semibold">
                  Babies Born
                </p>
              </div>
            </div>

            {/* Box Five  */}
            <div className="w-full">
              <div className="my-7 w-full border-r-white/50 py-7 max-sm:border-b-white/25 sm:border-r-4 lg:my-10 lg:pl-10">
                <p className="text-secondary text-5xl font-bold">12</p>
                <p className="text-brown-primary mt-20 font-semibold">
                  Surrogacy Countries
                </p>
              </div>
              <div className="ml-auto h-1 w-full bg-white/50 sm:hidden sm:w-[90%] lg:mx-auto"></div>
            </div>
            {/* Box Four  */}
            <div className="w-full">
              <div className="my-7 w-full py-7 max-sm:border-b-white/25 sm:pl-10 lg:my-10">
                <p className="text-secondary text-5xl font-bold">11 +</p>
                <p className="text-brown-primary mt-20 font-semibold">
                  Years of experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
