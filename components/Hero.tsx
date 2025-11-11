"use client";
import { gsap } from "gsap";
import PimaryButton from "./common/PimaryButton";
import Ellipses from "./common/Ellipses";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(SplitText);

const Hero = () => {
  const headingRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const headingText = new SplitText(headingRef.current, { type: "words" });
    const word = headingText.words;

    const tl = gsap.timeline();

    tl.from(".hero-ellipse", {
      scale: () => 7,
      duration: 3,
      delay: 0.2,
    })
      .from(
        word,
        {
          y: -40,
          opacity: 0,
          stagger: 0.09,
        },
        ">-0.5",
      )
      .fromTo(
        ".cta-btn",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.09,
        },
        "<0.5",
      );
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <div className="size-full">
        <video
          src="/video/International-Surrogacy-Services-Agency-KinPath-Surrogacy.mkv"
          autoPlay
          loop
          muted
          playsInline
          className="size-full object-cover"
        />
      </div>
      {/* Overlay  */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="px-2">
        {/* <Ellipses className="absolute bottom-0 left-0 h-[65%] w-full" />; */}
        <Ellipses className="hero-ellipse xs:scale-300 absolute bottom-0 left-0 h-[65%] w-full scale-500 sm:scale-200 md:h-full md:scale-100 xl:h-[65%]" />
        ;{/* Content  */}
        <div className="absolute top-[50%] md:top-[60%] xl:top-[53%]">
          <h1
            ref={headingRef}
            className="text-brown-primary text-center font-medium max-sm:text-[2.30rem] max-sm:leading-[2.30rem] sm:text-5xl xl:text-[7.25rem]"
          >
            Your path to parenthood, built on{" "}
            <span className="text-secondary">trust,</span>{" "}
            <span className="text-secondary">clarity,</span> and{" "}
            <span className="text-secondary">compassion</span>.
          </h1>
          <div className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-5 sm:mt-10">
            <PimaryButton className="cta-btn">Become a parent</PimaryButton>
            <PimaryButton className="cta-btn">Become an egg donor</PimaryButton>
            <PimaryButton className="cta-btn">Become a surrogate</PimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
