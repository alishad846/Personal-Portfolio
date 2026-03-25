import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";
import { profile } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);
export let smoother: { paused?: (state: boolean) => void } | null = null;

const Navbar = () => {
  useEffect(() => {
    const links = document.querySelectorAll(".header ul a");
    const handleNavClick = (e: Event) => {
      const element = e.currentTarget as HTMLAnchorElement;
      const section = element.getAttribute("data-href");

      if (!section) {
        return;
      }

      e.preventDefault();
      document.querySelector(section)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    links.forEach((elem) => {
      elem.addEventListener("click", handleNavClick);
    });

    return () => {
      links.forEach((elem) => {
        elem.removeEventListener("click", handleNavClick);
      });
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          SHAD
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {profile.email}
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
