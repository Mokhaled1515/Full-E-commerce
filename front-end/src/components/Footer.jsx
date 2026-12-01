import React from "react";
import { useTranslation } from "react-i18next";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

const Footer = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "facebook",
      icon: <FaFacebook />,
      hoverColor: "hover:text-blue-600",
    },
    {
      name: "linkedin",
      icon: <FaLinkedin />,
      hoverColor: "hover:text-blue-500",
    },
    {
      name: "instagram",
      icon: <AiFillInstagram />,
      hoverColor: "hover:text-pink-500",
    },
    {
      name: "twitter",
      icon: <FaTwitter />,
      hoverColor: "hover:text-sky-500",
    },
  ];

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className="border-t border-gray-200 dark:border-neutral-800 bg-white dark:bg-black text-gray-600 dark:text-gray-300 transition-colors"
    >
      <div className="container h-24 mx-auto px-4 py-5 flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
        <p className="text-lg text-center">
          {t("footer.copyright", { year: currentYear })} 
        </p>
        

        <div className="flex items-center justify-center gap-5 text-xl">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href="#"
              aria-label={t(`footer.social.${social.name}`)}
              title={t(`footer.social.${social.name}`)}
              className={`text-gray-500 dark:text-gray-400 ${social.hoverColor} transition-colors duration-200`}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
