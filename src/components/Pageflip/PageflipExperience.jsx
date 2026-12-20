import { useNavigate } from "react-router";
import VenomMoreBtn from "../Works/VenomMoreBtn";
import ProjectCard from "../../Pages/Project/ProjectCard";
import munsiBazar from "../../assets/display-ui-images/09-munsi-bazar.webp";
import "./PageflipExperience.css";

const SERVICES = [
  "E-commerce Stores",
  "Business Websites",
  "Motion UI",
  "AI Automation",
];

function PageflipExperience() {
  const navigate = useNavigate();

  return (
    <section
      id="pageflip"
      className="pageflip-experience"
      aria-labelledby="pageflip-title"
    >
      <header className="works-header">
        <h1 id="pageflip-title" className="works-title">Works</h1>
        <p className="mt-3 text-center text-sm uppercase tracking-[0.2em] text-neutral-500">
          Live production store — orders, admin, inventory &amp; CRM
        </p>
      </header>

      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-2 gap-3 sm:block">
          <ProjectCard
            image={munsiBazar}
            link="https://munsibazar.shop/"
            title="Munsi Bazar"
          />
        </div>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="Services">
          {SERVICES.map((service) => (
            <li
              key={service}
              className="rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-neutral-700"
            >
              {service}
            </li>
          ))}
        </ul>

        <div className="pageflip-view-all">
          <VenomMoreBtn
            onClick={() => navigate("/projects")}
            variant="default"
            size="md"
            glowColor="cyan"
            aria-label="View all projects"
          >
            View All
          </VenomMoreBtn>
        </div>
      </div>
    </section>
  );
}

export default PageflipExperience;
