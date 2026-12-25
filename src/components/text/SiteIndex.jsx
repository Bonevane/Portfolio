import { projects } from "../../data/Cards.js";
import { experiencePath } from "../../data/Paths.js";
import { sectionMap } from "../../data/Sections.js";

// The carousel only ever draws the few cards near the centre, so screen
// readers and crawlers never see the rest. This is the full list as plain
// links, visually hidden and kept out of the tab order.
const sections = [...new Set(projects.map((p) => p.section))];

export default function SiteIndex() {
  return (
    <nav className="sr-only" aria-label="All pages and projects">
      <a href={experiencePath} tabIndex={-1}>
        Experience & Publications
      </a>
      {sections.map((section) => (
        <ul key={section} aria-label={sectionMap[section].title}>
          {projects
            .filter((p) => p.section === section)
            .map((p) => (
              <li key={p.slug}>
                <a href={`/projects/${p.slug}`} tabIndex={-1}>
                  {p.title}
                </a>
              </li>
            ))}
        </ul>
      ))}
    </nav>
  );
}
