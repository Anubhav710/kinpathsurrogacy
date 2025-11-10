import clsx from "clsx";
import React from "react";

const SectionTitle = ({
  title,
  className,
  isGray,
}: {
  title: string;
  className?: string;
  isGray?: boolean;
}) => {
  return (
    <div className={clsx("mb-10")}>
      <p
        className={clsx(
          "flex flex-1 items-center gap-x-2 font-semibold tracking-wider md:text-lg",
          className,
          isGray ? "text-[#FFFCF7]" : "text-dark-brown",
        )}
      >
        <span
          className={clsx(
            "relative inline-block size-2 rounded-full",
            isGray ? "bg-[#FFFCF7]" : "bg-dark-brown",
          )}
        ></span>{" "}
        <span className="inline-block">{title}</span>
      </p>
    </div>
  );
};

export default SectionTitle;
