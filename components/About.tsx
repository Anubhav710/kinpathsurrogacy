import React from "react";

const About = () => {
  return (
    <section className="bg-primary padding-x padding-y">
      <div className="flex flex-col gap-y-3 sm:flex-row sm:items-start">
        <p className="text-brown-primary flex flex-1 items-center gap-x-2 text-lg font-semibold">
          <span className="bg-brown-primary relative inline-block size-2 rounded-full"></span>{" "}
          <span className="inline-block">About</span>
        </p>
        <div className="text-brown-primary text-md flex-2 space-y-3 md:text-2xl lg:space-y-5">
          <p>
            As our agency has grown, so has our commitment to the people at the
            heart of this journey—parents, surrogates, and egg donors. The name
            <span className="text-secondary font-bold"> KinPath</span> reflects
            that evolution.{" "}
          </p>
          <p>
            <span className="text-secondary font-bold">“Kin”</span> speaks to
            the deep human connection at the core of family creation—whether by
            birth, choice, or shared purpose.{" "}
            <span className="text-secondary font-bold">“Path”</span> represents
            the carefully guided journey we walk together, step by step.
          </p>
          <p>
            Together, KinPath symbolizes a trusted way forward to build family
            with care, clarity, and compassion. And with over{" "}
            <span className="text-secondary font-bold">
              11 years of experience
            </span>
            , we’ve helped families grow across{" "}
            <span className="text-secondary font-bold">12 countries</span>,
            always guided by ethics, transparency, and heart.
          </p>
          <p>
            Across the countries where we operate, we tailor every
            journey—whether you’re becoming a parent, donating eggs, or carrying
            a child for someone else—with personalized care and expert guidance
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
