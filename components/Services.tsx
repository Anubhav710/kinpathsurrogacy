"use client";
import { useGSAP } from "@gsap/react";
import gsap, { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";
import PimaryButton from "./common/PimaryButton";
import Image from "next/image";

const serviceCard = [
  {
    title: "Your Family. Our Priority.",
    description:
      "Choosing surrogacy is a big step. At KinPath, we make it easier, safer, and more transparent.",
    details: [
      "Programs in Mexico, Colombia, Ghana, and Thailand",
      "Legal guidance and full coordination from start to finish",
      "Personalized support with multilingual communication",
      "24/7 assistance — we’re always just a message away",
      "Fixed-cost packages available. As a general guide, our most expensive program costs about half of a comparable one in the US. Fees range from €42,000 to €80,000.",
    ],
    buttons: [
      {
        title: "Our Surrogacy Problems",
        href: "/",
      },
      {
        title: "Speak to a specialist",
        href: "/",
      },
    ],
    imageURL:
      "https://kinpathsurrogacy.com/wp-content/uploads/2025/05/6b1b6ff42adcfce0376c9a01358cad3c5f9009ae-1536x1024.webp",
    imageData: ["220+ babies born", "102 ctive cases"],
  },
];

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  useGSAP(() => {
    let height = ref.current?.offsetHeight || 0;
    console.log(height);
    if (height) {
      gsap.set("#box-2", {
        marginTop: `-${height - 110}px`,
        height: `${height}px`,
      });
      gsap.set("#box-3", {
        marginTop: `-${height - 110}px`,
        height: `${height}px`,
      });
    }

    console.log(height);

    gsap.to("#box-2", {
      marginTop: 0,
      duration: 1,
      ease: "power3.in",
      scrollTrigger: {
        trigger: "#box-1",
        start: "top center",
      },
    });
    gsap.to("#box-3", {
      marginTop: 0,
      duration: 1,
      ease: "power3.in",
      scrollTrigger: {
        trigger: "#box-1",
        start: "bottom center",
      },
    });
  }, []);

  return (
    <section className="bg-primary relative">
      {/* Box-1  */}
      <div
        ref={ref}
        id="box-1"
        className="bg-brown-primary padding-x relative w-full rounded-t-4xl py-16 sm:rounded-t-[3.5rem]"
      >
        <div className="flex flex-col gap-y-3 sm:flex-row sm:items-start">
          {/* Left Side  */}
          <p className="text-dark-brown flex flex-1 items-center gap-x-2 font-semibold tracking-wider">
            <span className="bg-dark-brown relative inline-block size-2 rounded-full"></span>{" "}
            <span className="inline-block">For Intended Parents</span>
          </p>

          {/* right side  */}
          <div className="text-dark-brown text-md flex-2 space-y-3 lg:space-y-5">
            <h2 className="text-3xl font-bold">Your Family. Our Priority.</h2>
            <p className="sm:text-lg">
              Choosing surrogacy is a big step. At KinPath, we make it{" "}
              <span className="font-bold">easier,</span>
              <span className="font-bold">safer,</span>
              and more <span className="font-bold">transparent.</span>
            </p>

            <ul className="padding-x list-disc space-y-2 font-medium">
              <li>Programs in Mexico, Colombia, Ghana, and Thailand</li>
              <li>Legal guidance and full coordination from start to finish</li>
              <li>Personalized support with multilingual communication</li>
              <li>24/7 assistance — we’re always just a message away</li>
              <li>
                Fixed-cost packages available. As a general guide, our most
                expensive program costs about half of a comparable one in the
                US. Fees range from ₹42,000 to ₹80,000.
              </li>
            </ul>
            {/* Buttons  */}
            <div className="mt-10 flex flex-col gap-y-5">
              <PimaryButton className="bg-dark-brown text-brown-primary hover:text-dark-brown">
                Our surrogacy programs
              </PimaryButton>
              <PimaryButton className="ring-dark-brown text-primary ring">
                Speak to a Specialist
              </PimaryButton>
            </div>
            {/* Image Container  */}
            <div className="relative max-w-[860px]">
              <Image
                src={"/images/service-1.webp"}
                alt="image"
                width={1546}
                height={1034}
                className="rounded-4xl"
              />
              <div className="tags text-dark-brown">
                <p className="bg-secondary absolute top-7 left-5 w-fit rounded-full px-5 py-1 text-lg font-semibold">
                  220+ babies born
                </p>
                <p className="bg-secondary absolute right-5 bottom-7 w-fit rounded-full px-5 py-1 text-lg font-semibold">
                  102 active cases
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Box-2  */}
      <div className="bg-brown-primary">
        <div
          id="box-2"
          className="bg-primary padding-x relative h-screen w-full rounded-t-4xl py-16 sm:rounded-t-[3.5rem]"
        >
          <div className="flex flex-col gap-y-3 sm:flex-row sm:items-start">
            {/* Left Side  */}
            <p className="text-brown-primary flex flex-1 items-center gap-x-2 font-semibold tracking-wider">
              <span className="bg-brown-primary relative inline-block size-2 rounded-full"></span>{" "}
              <span className="inline-block">For Intended Parents</span>
            </p>

            {/* right side  */}
            <div className="text-brown-primary text-md flex-2 space-y-3 lg:space-y-5">
              <h2 className="text-3xl font-bold">Your Family. Our Priority.</h2>
              <p className="sm:text-lg">
                Choosing surrogacy is a big step. At KinPath, we make it{" "}
                <span className="font-bold">easier,</span>
                <span className="font-bold">safer,</span>
                and more <span className="font-bold">transparent.</span>
              </p>

              <ul className="padding-x list-disc space-y-2 font-medium">
                <li>Programs in Mexico, Colombia, Ghana, and Thailand</li>
                <li>
                  Legal guidance and full coordination from start to finish
                </li>
                <li>Personalized support with multilingual communication</li>
                <li>24/7 assistance — we’re always just a message away</li>
                <li>
                  Fixed-cost packages available. As a general guide, our most
                  expensive program costs about half of a comparable one in the
                  US. Fees range from ₹42,000 to ₹80,000.
                </li>
              </ul>
              {/* Buttons  */}
              <div className="mt-10 flex flex-col gap-y-5">
                <PimaryButton className="text-brown-primary hover:text-dark-brown">
                  Read the Egg Donor FAQ
                </PimaryButton>
              </div>
              {/* Image Container  */}
              <div className="relative max-w-[860px]">
                <Image
                  src={"/images/service-1.webp"}
                  alt="image"
                  width={1546}
                  height={1034}
                  className="rounded-4xl"
                />
                <div className="tags text-dark-brown">
                  <p className="bg-secondary absolute top-7 left-5 w-fit rounded-full px-5 py-1 text-lg font-semibold">
                    220+ babies born
                  </p>
                  <p className="bg-secondary absolute right-5 bottom-7 w-fit rounded-full px-5 py-1 text-lg font-semibold">
                    102 active cases
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Box-3  */}
      <div
        id="box-3"
        className="bg-brown-primary padding-x relative h-screen w-full rounded-t-4xl py-16 sm:rounded-t-[3.5rem]"
      >
        <div className="flex flex-col gap-y-3 sm:flex-row sm:items-start">
          {/* Left Side  */}
          <p className="text-dark-brown flex flex-1 items-center gap-x-2 font-semibold tracking-wider">
            <span className="bg-dark-brown relative inline-block size-2 rounded-full"></span>{" "}
            <span className="inline-block">For Intended Parents</span>
          </p>

          {/* right side  */}
          <div className="text-dark-brown text-md flex-2 space-y-3 lg:space-y-5">
            <h2 className="text-3xl font-bold">Your Family. Our Priority.</h2>
            <p className="sm:text-lg">
              Choosing surrogacy is a big step. At KinPath, we make it{" "}
              <span className="font-bold">easier,</span>
              <span className="font-bold">safer,</span>
              and more <span className="font-bold">transparent.</span>
            </p>

            <ul className="padding-x list-disc space-y-2 font-medium">
              <li>Programs in Mexico, Colombia, Ghana, and Thailand</li>
              <li>Legal guidance and full coordination from start to finish</li>
              <li>Personalized support with multilingual communication</li>
              <li>24/7 assistance — we’re always just a message away</li>
              <li>
                Fixed-cost packages available. As a general guide, our most
                expensive program costs about half of a comparable one in the
                US. Fees range from ₹42,000 to ₹80,000.
              </li>
            </ul>
            {/* Buttons  */}
            <div className="mt-10 flex flex-col gap-y-5">
              <PimaryButton className="bg-dark-brown text-brown-primary hover:text-dark-brown">
                Our surrogacy programs
              </PimaryButton>
              <PimaryButton className="ring-dark-brown text-primary ring">
                Speak to a Specialist
              </PimaryButton>
            </div>
            {/* Image Container  */}
            <div className="relative max-w-[860px]">
              <Image
                src={"/images/service-1.webp"}
                alt="image"
                width={1546}
                height={1034}
                className="rounded-4xl"
              />
              <div className="tags text-dark-brown">
                <p className="bg-secondary absolute top-7 left-5 w-fit rounded-full px-5 py-1 text-lg font-semibold">
                  220+ babies born
                </p>
                <p className="bg-secondary absolute right-5 bottom-7 w-fit rounded-full px-5 py-1 text-lg font-semibold">
                  102 active cases
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
