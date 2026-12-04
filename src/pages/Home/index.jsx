import { useDispatch, useSelector } from "react-redux";
import "./home.css";
import { socket } from "../../socket";
import LikeButton from "../../components/LikeButton";
import Contact from "../../components/Contact";
import Collapse from "../../components/Collapse";
import Cards from "../../components/Cards";
import AreaForText from "../../components/AreaForText";
import NewAccueil from "../../components/NewAccueil";
import Snow from "../../components/Snow";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import { userSlice } from "../../Slices/userSlice";

import { useCanRunSnow } from "../../hooks/useCanRunSnow";

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fond = useRef();
  const showSnow = useCanRunSnow(45);

  const unsortedprojects = useSelector((state) => state.data.projects);
  const language = useSelector((state) => state.data.language);
  const skills = useSelector((state) => state.data.skills);
  const likes = useSelector((state) => state.data.likes);
  const tools = useSelector((state) => state.data.tools);
  const translations = useSelector((state) => state.data.translations);

  let projects = structuredClone(unsortedprojects);
  projects.sort(function (a, b) {
    if (a.date > b.date) return -1;
    if (a.date < b.date) return 1;
    return 0;
  });
  let newTab = [];
  for (let proj of projects) {
    if (proj.best === true) {
      newTab.push(proj);
    }
  }

  const [loading, setLoading] = useState(true);
  const [sortedProjects, setSortedProjects] = useState(newTab);

  useEffect(() => {
    if (
      likes !== null &&
      skills !== null &&
      tools !== null &&
      translations !== null &&
      projects.length > 0
    ) {
      setLoading(false);
    } else {
      navigate("/Loader/Home");
    }
  }, []);

  useEffect(() => {
    AOS.init();
  }, []);

  // apparition/disparition du fond d'ecran lors du scroll

  useEffect(() => {
    const onScroll = () => {
      if (fond.current) {
        const opacity = Math.max(0, 1 - window.scrollY / 1000);
        fond.current.style.opacity = opacity;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function projectChoice() {
    setSortedProjects([]);
    newTab = [];
    for (let proj of projects) {
      if (
        proj.best === true &&
        document.querySelector(".topProject").checked === true
      ) {
        newTab.push(proj);
      }

      if (
        proj.category === "Front-end" &&
        document.querySelector(".frontEnd").checked === true
      ) {
        newTab.push(proj);
      }

      if (
        proj.category === "Full stack" &&
        document.querySelector(".fullStack").checked === true
      ) {
        newTab.push(proj);
      }

      if (
        proj.category === "Design" &&
        document.querySelector(".design").checked === true
      ) {
        newTab.push(proj);
      }

      if (
        proj.category === "C.M.S" &&
        document.querySelector(".cms").checked === true
      ) {
        newTab.push(proj);
      }

      if (document.querySelector(".Tous").checked === true) {
        newTab.push(proj);
      }
    }
    setSortedProjects(newTab);
  }

  /* Mise à jour des likes à la réception d'un signal socket.io */

  useEffect(() => {
    socket.on("receive_message", (data) => {
      console.log("Mise à jour temps réel reçue pour le like :", data);
      dispatch(
        userSlice.actions.updateLike({
          id: data.id,
          likes: data.likes,
        }),
      );
      dispatch(userSlice.actions.setChatbotMood("thx"));
      setTimeout(() => {
        dispatch(userSlice.actions.setChatbotMood("normal"));
      }, 1500);
    });
    return () => {
      socket.off("receive_message");
    };
  }, [dispatch]);

  /*on consulte la largeure de la page au chargement afin de ne pas afficher le composant snow (les petales de cerisier) 
  sur les basses resolutions (composant gourmand en ressources)*/

  // const Lscreen = window.innerWidth;

  if (loading === false) {
    return (
      <div>
        <div className="home body">
          {showSnow && (
            <div className="petales">
              <Snow></Snow>
            </div>
          )}
          <div className="fadeIn"></div>
          <img
            src="https://pierre-le-developpeur.com/assets/fond_accueil.jpg"
            alt="fond"
            className="fond"
            ref={fond}
          />
          <div className="without">
            <span id="accueil"></span>
            <NewAccueil></NewAccueil>

            <div className="reco">
              <span id="reco" className="recoAnchor"></span>
              <div className="recoTxt">
                <AreaForText
                  props={{
                    french: translations.recommendation[0].contentfr,
                    english: translations.recommendation[0].contenteng,
                    likes: null,
                    links: null,
                    edit: false,
                    style: "empty",
                    id: "home02",
                    sign: true,
                    author: translations.recommendation[0].author,
                    authorLink: translations.recommendation[0].link,
                  }}
                ></AreaForText>
              </div>

              <LikeButton
                propsLike={{ id: likes[4]._id, color: "black" }}
              ></LikeButton>
            </div>
          </div>
          <div className="gradient"></div>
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
                        Cette combinaison de curiosité, de créativité, de
                        passion et de minutie constitue véritablement mon
                        'super-pouvoir' de développeur 💪, me permettant
                        d'aborder chaque défi avec enthousiasme et de livrer des
                        résultats de qualité.
                      </p>
                    ) : (
                      <p className="finalText">
                        This combination of curiosity, creativity, passion, and
                        meticulousness truly constitutes my 'superpower' as a
                        developer 💪, allowing me to approach each challenge
                        with enthusiasm and deliver quality results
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
                src="https://pierre-le-developpeur.com/assets/background.png"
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

          <div className="projets" id="projets">
            <form className="projectChoice">
              <div className="background"></div>
              <input
                type="radio"
                id="topProject"
                name="projectChoice"
                value="topProject"
                defaultChecked
                className={
                  language === "FR"
                    ? "topProject topProjectfr choice"
                    : "topProject topProjecteng choice"
                }
                onChange={(evt) => projectChoice(evt)}
              ></input>

              <input
                type="radio"
                id="frontEnd"
                name="projectChoice"
                value="frontEnd"
                className="frontEnd choice"
                onChange={(evt) => projectChoice(evt)}
              ></input>

              <input
                type="radio"
                id="design"
                name="projectChoice"
                value="design"
                className="design choice"
                onChange={(evt) => projectChoice(evt)}
              ></input>

              <input
                type="radio"
                id="fullStack"
                name="projectChoice"
                value="fullStack"
                className="fullStack choice"
                onChange={(evt) => projectChoice(evt)}
              ></input>

              <input
                type="radio"
                id="cms"
                name="projectChoice"
                value="cms"
                className="cms choice"
                onChange={(evt) => projectChoice(evt)}
              ></input>

              <input
                type="radio"
                id="Tous"
                name="projectChoice"
                value="Tous"
                className={
                  language === "FR"
                    ? "Tous Tousfr choice"
                    : "Tous Touseng choice"
                }
                onChange={(evt) => projectChoice(evt)}
              ></input>
            </form>
            {loading === false
              ? sortedProjects.map((project) => (
                  <div key={project._id}>
                    <Cards project={project}></Cards>
                  </div>
                ))
              : ""}
          </div>
          <Contact props={{ likeId: "65dc9d6a700bae9e300a79aa" }} />
        </div>
      </div>
    );
  }
}

export default Home;
