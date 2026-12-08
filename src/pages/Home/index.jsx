import { useDispatch, useSelector } from "react-redux";
import "./index.css";
import { socket } from "../../socket";
import Contact from "../../components/Contact";
import Accueil from "../../components/Accueil";
import Snow from "../../components/Snow";
import DisplayProjects from "../../components/DisplayProjects";
import Reco from "../../components/Reco";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import { userSlice } from "../../Slices/userSlice";

import { useCanRunSnow } from "../../hooks/useCanRunSnow";
import Competences from "../../components/Competences";

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fond = useRef();
  const showSnow = useCanRunSnow(45);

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
            <Reco />
          </div>
          <Competences />
          <DisplayProjects loading={loading} />
          <Contact props={{ likeId: "65dc9d6a700bae9e300a79aa" }} />
        </div>
      </div>
    );
  }
}

export default Home;
