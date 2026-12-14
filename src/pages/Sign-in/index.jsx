import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setTokenThunk } from "../../thunkActionsCreator";
import "./index.css";
import Snow from "../../components/Snow";
import Contact from "../../components/Contact";
import { socket } from "../../socket";
import { userSlice } from "../../Slices/userSlice";
import { useCanRunSnow } from "../../hooks/useCanRunSnow";

import Door from "./door.png";
import ClosedDoorFr from "./closed-door-fr.png";
import ClosedDoorEng from "./closed-door-eng.png";
import KeyPic from "./logo_key.png";

function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const name = useRef();
  const pass = useRef();
  const remember = useRef();

  const [mailError, setMailError] = useState(false);
  const [passError, setPassError] = useState(false);
  const [sendingError, setSendingError] = useState(false);
  const [loading, setLoading] = useState(true);

  const language = useSelector((state) => state.data.language);
  const translations = useSelector((state) => state.data.translations);
  const likes = useSelector((state) => state.data.likes);

  const showSnow = useCanRunSnow(45);

  useEffect(() => {
    if (likes !== null && translations !== null) {
      setLoading(false);
    } else {
      navigate("/Loader/Sign-in");
    }
  }, []);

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

  const formNameError = (e) => {
    const emailRegExp = new RegExp("[a-z0-9._-]+@[a-z0-9._-]+\\.[a-z0-9._-]+");
    if (emailRegExp.test(e.target.value)) {
      setMailError(false);
    } else {
      setMailError(true);
      setSendingError(false);
    }
  };

  const formPassError = (e) => {
    if (e.target.value !== "") {
      setPassError(false);
    } else {
      setPassError(true);
      setSendingError(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const emailRegExp = new RegExp("[a-z0-9._-]+@[a-z0-9._-]+\\.[a-z0-9._-]+");
    const email = name.current.value;
    const password = pass.current.value;
    const rememberChecked = remember.current.checked;
    if (emailRegExp.test(name.current.value) && pass.current.value !== "") {
      const setTokenResult = await dispatch(
        setTokenThunk(email, password, rememberChecked),
      );

      if (setTokenResult) {
        navigate("/User");
      } else {
        setSendingError(true);
      }
    }
  };

  if (loading === false) {
    return (
      <main className="signPage">
        <Contact props={{ likeId: "65dc9d6a700bae9e300a79aa" }} />
        {showSnow && (
          <div className="snow">
            <Snow></Snow>
          </div>
        )}
        <div className="fadeIn"></div>
        <section className="signin">
          <h1>{language === "FR" ? "Connexion" : "Sign In"} </h1>

          {language === "FR" ? (
            <div className="backOfficeTxt">
              <p>
                Derrière cette porte se cache mon espace : le back-office de ce
                portfolio !
              </p>
              <p>
                C’est ici que je poste mes projets, que j’ajoute des compétences
                ou que je modifie le contenu de ce site.
              </p>
              <p>Je suis le seul à avoir la clé 🗝️.</p>
            </div>
          ) : (
            <div className="backOfficeTxt">
              <p>
                Behind this door lies my space: the back office of this
                portfolio!
              </p>
              <p>
                This is where I post my projects, add skills, or modify the
                content of this site.
              </p>
              <p>I’m the only one with the key 🗝️.</p>
            </div>
          )}

          <form onSubmit={(e) => submit(e)}>
            <div className="username">
              <label htmlFor="username">E-mail:</label>
              <input
                ref={name}
                type="text"
                id="username"
                onChange={formNameError}
              />
            </div>
            <div className="password">
              <label htmlFor="password">
                {language === "FR" ? "Mot de passe:" : "Password:"}
              </label>
              <input
                ref={pass}
                type="password"
                id="password"
                onChange={formPassError}
              />
            </div>
            <div>
              <input type="checkbox" id="remember-me" ref={remember} />
              <label htmlFor="remember-me" className="remember">
                {language === "FR" ? "Laisse-moi connecté" : "Remember me"}
              </label>
            </div>

            {mailError || passError === true ? (
              <p className="error">
                {language === "FR"
                  ? "e-mail invalide ou mot de passe vide"
                  : "Invalid email format or empty password"}
              </p>
            ) : (
              <button className="connectMe">
                <img src={KeyPic} alt="logo key"></img>{" "}
              </button>
            )}
          </form>
        </section>

        {sendingError === true ? (
          language === "FR" ? (
            <img src={ClosedDoorFr} alt="door" className="porte"></img>
          ) : (
            <img src={ClosedDoorEng} alt="door" className="porte"></img>
          )
        ) : (
          <img src={Door} alt="door" className="porte"></img>
        )}
      </main>
    );
  } else {
    setTimeout(() => {
      navigate("/Sign-in");
    }, 500);
  }
}
export default SignIn;
