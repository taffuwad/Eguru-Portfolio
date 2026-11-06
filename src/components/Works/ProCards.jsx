import { useEffect, useState } from "react";

const PROJECTS = [
  { name: "Restaurant", className: "card-restaurant", speed: "0.2" , link: "https://qissa-restauent.netlify.app/"},
  { name: "Shop", className: "card-shop", speed: "0.3" , link: "https://maisonclo.netlify.app/"},
  { name: "Real estate", className: "card-real-estate", speed: "0.4" , link: "https://formaestate.vercel.app/"},
  { name: "Restaurant concept", className: "card-apartment", speed: "0.5" , link: "https://zolt-apartment.vercel.app/"},
];

const ProCards = () => {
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
    <div className="works-gallery cursor-pointer z-10 ">
      {PROJECTS.map(({ name, className, speed, link }) => (
        <a
          key={className}
          className={`pro-card ${className}`}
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

export default ProCards;
