import React from "react";
import PimaryButton from "./common/PimaryButton";

const CTA = () => {
  return (
    <section className="padding-x padding-y">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-dark-brown text-center text-2xl md:text-5xl">
          Whether you're <span className="font-bold">growing your family</span>{" "}
          or <span className="font-bold">helping someone else </span>
          grow theirs, KinPath is here for you.
        </h1>
        <div className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-5 sm:mt-10">
          <PimaryButton className="ring-dark-brown text-dark-brown">
            Become a parent
          </PimaryButton>
          <PimaryButton className="ring-dark-brown text-dark-brown">
            Become an egg donor
          </PimaryButton>
          <PimaryButton className="ring-dark-brown text-dark-brown">
            Become a surrogate
          </PimaryButton>
        </div>
      </div>
    </section>
  );
};

export default CTA;
