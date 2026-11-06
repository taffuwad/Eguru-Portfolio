import { useEffect, useState } from "react";
import './ProCard2.css'

const PROJECTS = [
  { name: "Restaurant2", className: "card-baber", speed: "-0.1" , link: "https://crispstyle.vercel.app/"},
  { name: "Shop2", className: "card-badminton", speed: "-0.13" , link: "https://tenishub-inky.vercel.app/"},
  { name: "Real estate2", className: "card-gym", speed: "-0.18" , link: "https://southoscerog.vercel.app/"},
  { name: "Restaurant concept2", className: "card-cleaning", speed: "-0.2" , link: "https://x-cleaner-phi.vercel.app/"},
];

const ProCard2 = () => {
  const [enableParallax, setEnableParallax] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1025px)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1025px)");
    const updateParallax = (event) => setEnableParallax(event.matches);

    mediaQuery.addEventListener("change", updateParallax);
    return () => mediaQuery.removeEventListener("change", updateParallax);
  }, []);

  return (
    <div className="works-gallery2 cursor-pointer">
      {PROJECTS.map(({ name, className, speed, link }) => (
        <a
          key={className}
          className={`pro-card2 ${className}`}
          aria-label={name}
          href={link}
          target="_blank"
          {...(enableParallax
            ? { "data-scroll": "", "data-scroll-speed": speed }
            : {})}
        />
      ))}
    </div>
  );
};

export default ProCard2;
