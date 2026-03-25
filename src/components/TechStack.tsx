import { skillGroups } from "../data/portfolioData";
import "./styles/TechStack.css";

const TechStack = () => {
  return (
    <section className="techstack section-container scroll-reveal">
      <div className="techstack-shell">
        <div className="techstack-heading">
          <p>Core technologies I use</p>
          <h2>Technical Stack</h2>
        </div>
        <div className="techstack-grid">
          {skillGroups.map((group) => (
            <article className="techstack-card" key={group.title}>
              <div className="techstack-copy">
                <h3>{group.title}</h3>
                <p className="techstack-summary">{group.items.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
