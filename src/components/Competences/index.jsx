import { useSelector } from "react-redux";
import "./index.css";
import Collapse from "../../components/Collapse";
import AreaForText from "../../components/AreaForText";
import Background from "./background.png";

export default function Competences() {
  const language = useSelector((state) => state.data.language);
  const skills = useSelector((state) => state.data.skills);
  const tools = useSelector((state) => state.data.tools);

  return (
    <div className="competences">
      <span id="competences"></span>
      <div className="contentSkills">
        <AreaForText
          props={{
            french: "",
            english: "",
            likes: null,
            links: null,
            edit: false,
            style: "purpleAndWitheTextarea",
            frenchTitle: "Competences",
            englishTitle: "Skills",
            id: "home03",
          }}
          content={
            <div className="collapseContent">
              {language === "FR" ? (
                <p className="finalText">
                  Cette combinaison de curiosité, de créativité, de passion et
                  de minutie constitue véritablement mon 'super-pouvoir' de
                  développeur 💪, me permettant d'aborder chaque défi avec
                  enthousiasme et de livrer des résultats de qualité.
                </p>
              ) : (
                <p className="finalText">
                  This combination of curiosity, creativity, passion, and
                  meticulousness truly constitutes my 'superpower' as a
                  developer 💪, allowing me to approach each challenge with
                  enthusiasm and deliver quality results
                </p>
              )}
              <div className="logoAndTitle">
                <img
                  src={skills[1].picture_url}
                  alt="logo"
                  className="logo"
                ></img>
                <p className="toolTitle">
                  {language === "FR"
                    ? skills[1].french_title
                    : skills[1].english_title}
                </p>
              </div>
              <div className="logoAndTitle">
                <img
                  src={skills[2].picture_url}
                  alt="logo"
                  className="logo"
                ></img>
                <p className="toolTitle">
                  {language === "FR"
                    ? skills[2].french_title
                    : skills[2].english_title}
                </p>
              </div>
              <div className="logoAndTitle">
                <img
                  src={skills[13].picture_url}
                  alt="logo"
                  className="logo"
                ></img>
                <p className="toolTitle">
                  {language === "FR"
                    ? skills[13].french_title
                    : skills[13].english_title}
                </p>
              </div>

              <div className="logoAndTitle">
                <img
                  src={skills[14].picture_url}
                  alt="logo"
                  className="logo"
                ></img>
                <p className="toolTitle">
                  {language === "FR"
                    ? skills[14].french_title
                    : skills[14].english_title}
                </p>
              </div>
            </div>
          }
        ></AreaForText>
      </div>
      <div className="pictureJap">
        <img
          src={Background}
          className="background"
          alt="cerisier du japon (background)"
        ></img>
      </div>

      <div className="tools">
        <div className="collapse">
          <Collapse
            name={"Design/Mao"}
            content={tools.map((tool) =>
              tool.categorie === "Design" ? (
                <div key={tool._id} className="collapseContent">
                  <div className="logoAndTitle">
                    <img
                      src={tool.picture_url}
                      alt="logo"
                      className="logo"
                    ></img>
                    <p className="toolTitle">{tool.title} </p>
                  </div>
                </div>
              ) : (
                ""
              ),
            )}
          ></Collapse>
        </div>
        <div className="collapse">
          <Collapse
            name={"Front-end"}
            content={tools.map((tool) =>
              tool.categorie === "Front-end" ? (
                <div key={tool._id} className="collapseContent">
                  <div className="logoAndTitle">
                    <img
                      src={tool.picture_url}
                      alt="logo"
                      className="logo"
                    ></img>
                    <p className="toolTitle">{tool.title}</p>
                  </div>
                </div>
              ) : (
                ""
              ),
            )}
          ></Collapse>
        </div>
        <div className="collapse">
          <Collapse
            name={"Back-end"}
            content={tools.map((tool) =>
              tool.categorie === "Back-end" ? (
                <div key={tool._id} className="collapseContent">
                  <div className="logoAndTitle">
                    <img
                      src={tool.picture_url}
                      alt="logo"
                      className="logo"
                    ></img>
                    <p className="toolTitle">{tool.title}</p>
                  </div>
                </div>
              ) : (
                ""
              ),
            )}
          ></Collapse>
        </div>
      </div>
    </div>
  );
}
