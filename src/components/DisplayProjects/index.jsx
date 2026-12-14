import { useSelector } from "react-redux";
import "./index.css";
import Cards from "../../components/Cards";
import { useState } from "react";

const categories = [
  {
    id: "topProject",
    category: "best",
    fr: "Projets phares",
    en: "Top projects",
  },
  { id: "frontEnd", category: "Front-end", fr: "Front-end", en: "Front-end" },
  { id: "design", category: "Design", fr: "Design", en: "Design" },
  {
    id: "fullStack",
    category: "Full stack",
    fr: "Full stack",
    en: "Full stack",
  },
  { id: "cms", category: "C.M.S", fr: "C.M.S", en: "C.M.S" },
  {
    id: "Tous",
    category: "all",
    fr: "Tous les projets",
    en: "All projects",
  },
];

export default function DisplayProjects({ loading }) {
  const [category, setCategory] = useState("best");

  const revProjects = useSelector((state) => state.data.projects);
  const projects = revProjects
    .filter((project) => project.portfolio === true)
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  const language = useSelector((state) => state.data.language);

  return (
    <div className="projets" id="projets">
      <form className="projectChoice">
        <div className="background"></div>
        {categories.map(({ id, category: catValue, fr, en }) => {
          return (
            <label key={id} htmlFor={id} className={`${id}Label`}>
              {language === "FR" ? fr : en}
              <input
                type="radio"
                id={id}
                name="projectChoice"
                value={id}
                checked={category === catValue}
                onChange={() => setCategory(catValue)}
              />
            </label>
          );
        })}
      </form>
      {!loading &&
        projects
          .filter((project) => {
            if (category === "all") return true;
            if (category === "best") return project.best === true;
            return project.category === category;
          })
          .map((project) => (
            <div key={project._id}>
              <Cards project={project} />
            </div>
          ))}
    </div>
  );
}
