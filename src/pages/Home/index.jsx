import { useDispatch, useSelector } from "react-redux";
import "./index.css";
import { socket } from "../../socket";
import LikeButton from "../../components/LikeButton";
import Contact from "../../components/Contact";
import Collapse from "../../components/Collapse";
import AreaForText from "../../components/AreaForText";
import Accueil from "../../components/Accueil";
import Snow from "../../components/Snow";
import DisplayProjects from "../../components/DisplayProjects";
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

  const language = useSelector((state) => state.data.language);
  const projects = useSelector((state) => state.data.projects);
  const skills = useSelector((state) => state.data.skills);
  const likes = useSelector((state) => state.data.likes);
  const tools = useSelector((state) => state.data.tools);
  const translations = useSelector((state) => state.data.translations);

  const [loading, setLoading] = useState(true);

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

  /* Mise à jour des likes à la réception d'un signal socket.io */

  useEffect(() => {
    socket.on("receive_message", (data) => {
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
            <Accueil></Accueil>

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

          <DisplayProjects loading={loading} />

          <Contact props={{ likeId: "65dc9d6a700bae9e300a79aa" }} />
        </div>
      </div>
    );
  }
}

export default Home;
