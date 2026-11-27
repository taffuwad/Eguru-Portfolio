import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import VenomMoreBtn from "../Works/VenomMoreBtn";
import ThreeDImagePageflip from "../lightswind/3d-image-pageflip";
import { pageflipPages } from "../../data/pageflipPages";
import "./PageflipExperience.css";

function getBookSize() {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const maxPageHeight = Math.max(128, Math.min(420, viewportHeight - 430));
  const pageWidth = Math.max(
    96,
    Math.min(
      300,
      Math.floor((viewportWidth - 48) / 2 - 20),
      Math.floor(maxPageHeight / 1.34)
    )
  );
  const pageHeight = Math.max(
    128,
    Math.min(420, Math.round(pageWidth * 1.34), maxPageHeight)
  );

  return { pageWidth, pageHeight };
}

function PageflipExperience() {
  const [bookSize, setBookSize] = useState(getBookSize);
  const [reducedMotion, setReducedMotion] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const updateSize = () => setBookSize(getBookSize());
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const updateMotionPreference = () =>
      setReducedMotion(motionPreference.matches);

    window.addEventListener("resize", updateSize, { passive: true });
    motionPreference.addEventListener("change", updateMotionPreference);
    updateMotionPreference();

    return () => {
      window.removeEventListener("resize", updateSize);
      motionPreference.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  return (
    <section
      id="pageflip"
      className="pageflip-experience"
      aria-labelledby="pageflip-title"
    >
      <header className="pageflip-intro">
        <p className="pageflip-eyebrow">
          <span aria-hidden="true" />
          Selected work · 2026
        </p>
        <h2 id="pageflip-title">A portfolio, turned.</h2>
        <p className="pageflip-description">
          Eight projects, one page at a time. Click a page or use the controls
          to explore.
        </p>
      </header>

      <div className="pageflip-stage-wrap">
        <ThreeDImagePageflip
          pages={pageflipPages}
          pageWidth={bookSize.pageWidth}
          pageHeight={bookSize.pageHeight}
          perspective={1500}
          peekAngle={reducedMotion ? 0 : 9}
          turnAngle={180}
          duration={reducedMotion ? 0 : 0.72}
          easing="cubic-bezier(0.22, 0.75, 0.2, 1)"
          shadowIntensity={0.48}
          spineShift
          radius={4}
          showPageNumbers
          showSpineBinding
          accentColor="#3272a7"
          autoplay={false}
          interactive
          showControls
          style={{ paddingBlock: 0 }}
        />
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

      <p className="pageflip-footnote">
        <span aria-hidden="true">←</span>
        Turn the page to see what’s next
        <span aria-hidden="true">→</span>
      </p>
    </section>
  );
}

export default PageflipExperience;
