import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaX,
  FaYoutube,
} from "react-icons/fa6";

const footer = [
  {
    title: "Surrogacy",
    links: [
      { label: "Who We Are", href: "/who-we-are" },
      { label: "Our News & Blog", href: "/blog" },
      { label: "Surrogacy Process", href: "/surrogacy-process" },
      { label: "For Intended Parents", href: "/for-intended-parents" },
      { label: "For Surrogate Mothers", href: "/for-surrogate-mothers" },
      { label: "For Egg Donors", href: "/for-egg-donors" },
      { label: "Gay Surrogacy", href: "/gay-surrogacy" },
      { label: "Surrogacy Law", href: "/surrogacy-law" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Locations",
    links: [
      { label: "All Locations", href: "/locations" },
      { label: "Mexico", href: "/locations/mexico" },
      { label: "Colombia", href: "/locations/colombia" },
      { label: "Ghana", href: "/locations/ghana" },
      { label: "Thailand (Coming Soon)", href: "/locations/thailand" },
      { label: "Kenya (Coming Soon)", href: "/locations/kenya" },
    ],
  },
  {
    title: "Contact Us",
    links: [
      { label: "Become a Parent", href: "/contact/become-a-parent" },
      { label: "Become a Surrogate", href: "/contact/become-a-surrogate" },
      { label: "Become an Egg Donor", href: "/contact/become-an-egg-donor" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-primary padding-x rounded-t-4xl pt-20 pb-7 sm:rounded-t-[3.5rem]">
      <div className="border-brown-primary flex border-b-2 pb-10 max-sm:flex-col max-sm:gap-y-9">
        {/* left container  */}
        <div className="flex flex-1 flex-col justify-between">
          <Image
            src={"/images/KinPath_Logo.svg"}
            alt="logo"
            width={126}
            height={120}
          />
          <div>
            {/* Social media icons */}
            <div className="mt-4 flex space-x-4">
              <Link
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-brown-primary hover:text-secondary text-2xl"
              >
                <FaFacebook />
              </Link>
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-brown-primary hover:text-secondary text-2xl"
              >
                <FaInstagram />
              </Link>
              <Link
                href="https://www.twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-brown-primary hover:text-secondary text-2xl"
              >
                <FaTwitter />
              </Link>
              <Link
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-brown-primary hover:text-secondary text-2xl"
              >
                <FaLinkedinIn />
              </Link>
            </div>
          </div>
        </div>
        {/* right container  */}

        <div className="flex w-full flex-1 flex-wrap justify-between gap-x-5 max-sm:gap-y-3.5 sm:flex-[1.5]">
          {footer.map((item) => {
            return (
              <div key={item.title}>
                <h3 className="text-dark-brown text-xl font-semibold">
                  {item.title}
                </h3>
                <ul className="text-brown-primary mt-4 space-y-4 font-semibold">
                  {item.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="hover:text-secondary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
      <div className="text-brown-primary mt-7 flex items-center justify-between gap-y-3 max-sm:flex-col">
        <div className="space-x-4">
          <Link href={"/"}>Cookie Policy</Link>
          <Link href={"/"}>Privacy Statement</Link>
          <Link href={"/"}>Imprint</Link>
        </div>
        <div>
          <p>© 2025 KinPath Surr LLC</p>
        </div>
        <div>
          <p>
            Created By{" "}
            <Link
              href={"https://codewithanubhav.netlify.app/"}
              className="ml-2 text-2xl"
            >
              Anubhav
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
