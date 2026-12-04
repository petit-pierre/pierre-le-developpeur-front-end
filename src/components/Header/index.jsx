import "./index.css";

import { useEffect, useState } from "react";
import { userSlice } from "../../Slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { HashLink } from "react-router-hash-link";
import { Link } from "react-router-dom";

import React from "../../components/React";

import burgerIcon from "./burger.svg";
import Login from "./login.png";
import Logout from "./logout.png";
import LogoMalt from "./logo malt.png";
import LogoGithub from "./logo github.png";
import LogoLinkedin from "./logo linkedin.png";
import LogoTel from "./logo_tel.png";

function Header() {
  const dispatch = useDispatch();

  const language = useSelector((state) => state.data.language);
  const token = useSelector((state) => state.data.token);

  const [burger, setBurger] = useState(false);

  useEffect(() => {
    if (burger === true) {
      dispatch(userSlice.actions.setContactMenu(false));
    }
  }, [burger]);

  const signOut = () => {
    localStorage.clear();
    dispatch(userSlice.actions.setToken(null));
    setBurger(false);
  };

  /*changement de la langue (francais/anglais) avec le clavier pour l'accessibilité*/

  function changeLanguageByKey(evt) {
    if (evt.code === "Enter") {
      changeLanguage();
    }
  }

  /*changement de la langue (francais/anglais) */

  function changeLanguage() {
    language === "FR"
      ? dispatch(userSlice.actions.setLanguage("ENG"))
      : dispatch(userSlice.actions.setLanguage("FR"));
    setBurger(false);
  }
  return (
    <header className="allHeader">
      <div className="headerfield">
        <div className="header ">
          <nav id="nav" className={burger === true ? "active" : ""}>
            <div className="ul">
              <div className="logos ">
                <a
                  href="https://www.malt.fr/profile/pierreaubree"
                  target="_blank"
                  className="logoLink link1"
                  rel="noopener noreferrer"
                  tabIndex={2}
                >
                  <img src={LogoMalt} alt="logo malt" className="logo"></img>
                </a>
                <a
                  href="https://github.com/petit-pierre"
                  target="_blank"
                  className="logoLink link2"
                  rel="noopener noreferrer"
                  tabIndex={2}
                >
                  <img
                    src={LogoGithub}
                    alt="logo github"
                    className="logo"
                  ></img>
                </a>
                <a
                  href="https://www.linkedin.com/in/pierre-aubrée/"
                  target="_blank"
                  className="logoLink link3"
                  rel="noopener noreferrer"
                  tabIndex={3}
                >
                  <img
                    src={LogoLinkedin}
                    alt="logo linkedin"
                    className="logo"
                  ></img>
                </a>
              </div>

              <HashLink
                onClick={() => setBurger(false)}
                to="/#accueil"
                tabIndex={4}
              >
                <div className="discussContent li links txtLinks">
                  {language === "FR" ? "Accueil" : "Welcome"}
                </div>
              </HashLink>
              <HashLink
                onClick={() => setBurger(false)}
                to="/#reco"
                tabIndex={5}
              >
                <div className="discussContent li links txtLinks">
                  {language === "FR" ? "Recommandation" : "Advice"}
                </div>
              </HashLink>
              <HashLink
                onClick={() => setBurger(false)}
                to="/#competences"
                tabIndex={6}
              >
                <div className="discussContent li links txtLinks">
                  {" "}
                  {language === "FR" ? "Compétences" : "Skills"}
                </div>
              </HashLink>
              <HashLink
                onClick={() => setBurger(false)}
                to="/#projets"
                tabIndex={7}
              >
                <div className="discussContent li links txtLinks">
                  {language === "FR" ? "Projets" : "Projects"}
                </div>
              </HashLink>
              <div className="discussContent language links">
                {language}
                <input
                  type="checkbox"
                  className="demo5 discussContent"
                  id="demo5"
                  onClick={changeLanguage}
                />
                <label
                  className="discussContent"
                  htmlFor="demo5"
                  tabIndex={8}
                  onKeyDown={(evt) => changeLanguageByKey(evt)}
                ></label>
              </div>
              {token === null ? (
                <Link
                  to="/Sign-in"
                  onClick={() => setBurger(false)}
                  className="logPlace"
                  tabIndex={9}
                >
                  <img src={Login} alt="log in logo" className="logIn"></img>
                </Link>
              ) : (
                <div className="logPlace">
                  <Link
                    to="/User"
                    onClick={() => setBurger(false)}
                    tabIndex={9}
                  >
                    <img src={Login} alt="log in logo" className="logIn"></img>
                  </Link>
                  <Link
                    to="/"
                    onClick={signOut}
                    tabIndex={token !== null ? 9 : -1}
                  >
                    <img
                      src={Logout}
                      alt="log out logo"
                      className="logIn out"
                    ></img>
                  </Link>
                </div>
              )}
              <div className="marge"></div>
            </div>
            <div id="icons" onClick={() => setBurger(!burger)}>
              <img
                src={burgerIcon}
                alt="burger menu"
                className="icons"
                tabIndex={-1}
              ></img>
            </div>
          </nav>
        </div>
        <a href="tel:+33672094328" className="logotel">
          <img src={LogoTel} alt="logo telephone"></img>
        </a>
        <div className="animReact">
          <React></React>
        </div>
      </div>
      <div className="shape"></div>
      <div className="placeforheader"></div>
    </header>
  );
}

export default Header;
