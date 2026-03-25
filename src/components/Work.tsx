import { useEffect, useMemo, useState } from "react";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import WorkImage from "./WorkImage";
import "./styles/Work.css";
import { projects } from "../data/portfolioData";

const Work = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  useEffect(() => {
    const updateCardsPerPage = () => {
      if (window.innerWidth <= 720) {
        setCardsPerPage(1);
        return;
      }

      if (window.innerWidth <= 1100) {
        setCardsPerPage(2);
        return;
      }

      setCardsPerPage(3);
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);

    return () => {
      window.removeEventListener("resize", updateCardsPerPage);
    };
  }, []);

  const pages = useMemo(() => {
    const grouped = [];

    for (let index = 0; index < projects.length; index += cardsPerPage) {
      grouped.push(projects.slice(index, index + cardsPerPage));
    }

    return grouped;
  }, [cardsPerPage]);

  useEffect(() => {
    setPageIndex((current) => Math.min(current, Math.max(0, pages.length - 1)));
  }, [pages.length]);

  const currentProjects = pages[pageIndex] ?? [];

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header">
          <h2>
            My <span>Work</span>
          </h2>
          <div className="work-nav">
            <button
              type="button"
              className="work-nav-button"
              onClick={() => setPageIndex((current) => Math.max(0, current - 1))}
              disabled={pageIndex === 0}
              aria-label="Previous projects"
            >
              <MdArrowBack />
            </button>
            <button
              type="button"
              className="work-nav-button"
              onClick={() =>
                setPageIndex((current) => Math.min(pages.length - 1, current + 1))
              }
              disabled={pageIndex === pages.length - 1}
              aria-label="Next projects"
            >
              <MdArrowForward />
            </button>
          </div>
        </div>
        <div className="work-flex">
          {currentProjects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(pageIndex * cardsPerPage + index + 1).padStart(2, "0")}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.stack}</p>
                <p className="work-summary">{project.description}</p>
              </div>
              <WorkImage
                image={project.image}
                video={project.video}
                alt={project.name}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
