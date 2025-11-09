import React from "react";
import { clsx } from "clsx";

const Ellipses = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1440"
      height="413"
      viewBox="0 0 1440 413"
      fill="none"
      className={clsx(className)}
    >
      <path
        d="M1556 594.5C1556 922.833 1182.16 1189 721 1189C259.842 1189 -114 922.833 -114 594.5C-114 266.167 259.842 0 721 0C1182.16 0 1556 266.167 1556 594.5Z"
        fill="#80736B"
      ></path>
    </svg>
  );
};

export default Ellipses;
