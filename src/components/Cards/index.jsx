import { useSelector } from "react-redux";
import LikeButton from "../LikeButton";
//import Slider from "../Slider";
import "./index.css";
import { HashLink } from "react-router-hash-link";

function Cards({ project }) {
  const language = useSelector((state) => state.data.language);
  const tools = useSelector((state) => state.data.tools);

  return (
    <div
      className="cardField"
      data-aos="fade-right"
      // data-aos-offset="150"
      title={project.studie ? "projet d'étude" : ""}
    >
      <HashLink to={"/Project/" + project.french_title + "#project"}>
        {/* <div className="logoCards">
          {project.studie === true && (
            <img
              src="https://pierre-le-developpeur.com/assets/studies.png"
              className="studies"
              alt="studies icon"
              title={language === "FR" ? "projet d'étude" : "study project"}
            ></img>
          )}
        </div> */}
        <div>
          {/* <div className="cardSlide">
            <Slider
              sliders={project.sliders}
              mini={true}
              likeId={project.slider_likes_id}
            ></Slider>
          </div> */}
          <div className="cardResum">
            {language === "FR" ? (
              <>
                <p>
                  {project.french_title}
                  {project.studie && "            🎓"}{" "}
                </p>
                <p className="texte"> {project.french_resum} </p>
              </>
            ) : (
              <>
                <p>
                  {project.english_title}{" "}
                  {project.studie && "            🎓"}{" "}
                </p>
                <p className="texte"> {project.english_resum} </p>
              </>
            )}
            {project.tools.map((tool, index) => (
              <img
                key={index}
                src={tools.find((t) => t._id === tool.id).picture_url}
                alt={tool.name}
                title={tool.name}
                className="toolCard"
              />
            ))}
            {language === "FR" ? (
              <p className="more texte">en savoir plus ...</p>
            ) : (
              <p className="more texte">click to see more ...</p>
            )}

            <div className="likeCard">
              <LikeButton
                propsLike={{ id: project.content_likes_id, color: "black" }}
              ></LikeButton>
            </div>
          </div>
        </div>
      </HashLink>
    </div>
  );
}

export default Cards;
