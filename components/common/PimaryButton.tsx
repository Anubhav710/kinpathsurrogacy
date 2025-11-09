import clsx from "clsx";
import Link from "next/link";
import { ReactNode } from "react";

const PimaryButton = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  return (
    <Link
      href={"/"}
      className={clsx(
        `ring-brown-primary text-browring-brown-primary hover:bg-secondary text-brown-primary w-fit cursor-pointer rounded-full px-8 py-2 text-lg font-semibold uppercase ring-2 transition-all duration-300 hover:ring-0`,
        className,
      )}
    >
      {children}
    </Link>
  );
};

export default PimaryButton;
