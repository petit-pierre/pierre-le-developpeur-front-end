import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { putTranslationThunk } from "../../thunkActionsCreator";
import "./index.css";

function UpdateInfo() {
  const french_placeholder_mail = useRef();
  const english_placeholder_mail = useRef();
  const french_skills = useRef();
  const english_skills = useRef();
  const french_contact = useRef();
  const english_contact = useRef();
  const french_button = useRef();
  const english_button = useRef();
  const french_error_mail = useRef();
  const english_error_mail = useRef();
  const french_error_content = useRef();
  const english_error_content = useRef();
  const french_succes = useRef();
  const english_succes = useRef();
  const french_recommendation = useRef();
  const english_recommendation = useRef();
  const french_author = useRef();
  const french_link = useRef();

  const token = useSelector((state) => state.data.token);
  const reduxTranslation = useSelector((state) => state.data.translations);

  const translations = Object.assign(reduxTranslation);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [reco, setReco] = useState([]);
  const [truc, setTruc] = useState(0);
  const [cvFrFile, setCvFrFile] = useState(null);
  const [cvEngFile, setCvEngFile] = useState(null);
  const [uploading, setUploading] = useState({ fr: false, eng: false });

  useEffect(() => {
    setReco(reco.concat(reduxTranslation.recommendation));
  }, []);

  const title = "cv_aubree_pierre_fr.pdf";
  const titleEng = "cv_aubree_pierre_eng.pdf";

  function undo(evt) {
    evt.preventDefault();
    navigate("/User");
  }

  if (token === null) {
    return <Navigate to="../404/" replace={true} />;
  }

  async function handleCvUpload(evt, file, fileName, langKey) {
    evt.preventDefault();
    if (!file) return;

    setUploading((prev) => ({ ...prev, [langKey]: true }));

    try {
      const formData = new FormData();
      formData.append("image", file, fileName);

      const res = await fetch(
        "https://api.pierre-le-developpeur.com/api/pictures",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        },
      );

      if (!res.ok) {
        throw new Error(`Erreur HTTP : ${res.status}`);
      }

      alert(`CV (${langKey.toUpperCase()}) mis à jour avec succès !`);
    } catch (error) {
      console.error("Erreur lors de l'envoi du CV :", error);
      alert("Erreur lors de la mise à jour du CV.");
    } finally {
      setUploading((prev) => ({ ...prev, [langKey]: false }));
    }
  }

  function addReco(evt) {
    evt.preventDefault();
    let rec = {
      contentfr: french_recommendation.current.value,
      contenteng: english_recommendation.current.value,
      author: french_author.current.value,
      link: french_link.current.value,
    };
    reco.push(rec);
    setReco(reco);
    set(evt);
  }

  function deleteReco(evt, thisReco) {
    evt.preventDefault();
    const found = reco.find((sli) => sli === thisReco);
    const index = reco.findIndex((slideIndex) => slideIndex === found);
    reco.splice(index, 1);
    setReco(reco);
    set(evt);
  }

  function set(evt) {
    evt.preventDefault();
    setTruc(truc + 1);
  }

  function saveInfo(evt) {
    evt.preventDefault();

    const Submit = async () => {
      dispatch(putTranslationThunk(translation, token));
    };

    const translation = {
      english: {
        placeholder_mail: english_placeholder_mail.current.value,
        skills: english_skills.current.value,
        contact: english_contact.current.value,
        button: english_button.current.value,
        error_mail: english_error_mail.current.value,
        error_content: english_error_content.current.value,
        succes: english_succes.current.value,
        cv: `https://api.pierre-le-developpeur.com/images/${titleEng}`,
      },
      french: {
        placeholder_mail: french_placeholder_mail.current.value,
        skills: french_skills.current.value,
        contact: french_contact.current.value,
        button: french_button.current.value,
        error_mail: french_error_mail.current.value,
        error_content: french_error_content.current.value,
        succes: french_succes.current.value,
        cv: `https://api.pierre-le-developpeur.com/images/${title}`,
      },
      recommendation: reco,
    };

    Submit();
    navigate("/User");
  }

  return (
    <main className="putContent">
      <div>
        <h1>Info</h1>
        <fieldset className="skills">
          <p>Skills in french :</p>
          <p>Skills in english :</p>
          <textarea
            type="text"
            defaultValue={translations.french.skills}
            ref={french_skills}
          ></textarea>
          <textarea
            type="text"
            defaultValue={translations.english.skills}
            ref={english_skills}
          ></textarea>
        </fieldset>

        <fieldset className="cv">
          <div>
            <p>CV in french :</p>
            <iframe
              src={`https://api.pierre-le-developpeur.com/images/${title}`}
            />
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setCvFrFile(e.target.files[0])}
            />
            <button
              onClick={(evt) => handleCvUpload(evt, cvFrFile, title, "fr")}
              disabled={!cvFrFile || uploading.fr}
            >
              {uploading.fr ? "Envoi en cours..." : "Mettre à jour le CV FR"}
            </button>
          </div>

          <div>
            <p>CV in english :</p>
            <iframe
              src={`https://api.pierre-le-developpeur.com/images/${titleEng}`}
            />
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setCvEngFile(e.target.files[0])}
            />
            <button
              onClick={(evt) => handleCvUpload(evt, cvEngFile, titleEng, "eng")}
              disabled={!cvEngFile || uploading.eng}
            >
              {uploading.eng ? "Envoi en cours..." : "Mettre à jour le CV EN"}
            </button>
          </div>
        </fieldset>

        <fieldset className="updateInfos">
          <p>Contact in french :</p>
          <textarea
            type="text"
            defaultValue={translations.french.contact}
            ref={french_contact}
          ></textarea>
          <p>Contact in english :</p>
          <textarea
            type="text"
            defaultValue={translations.english.contact}
            ref={english_contact}
          ></textarea>
          <p>Placeholder for mail in french :</p>
          <textarea
            ref={french_placeholder_mail}
            defaultValue={translations.french.placeholder_mail}
          ></textarea>
          <p>Placeholder for mail in english :</p>
          <textarea
            ref={english_placeholder_mail}
            defaultValue={translations.english.placeholder_mail}
            type="text"
          ></textarea>
          <p>Button in french :</p>
          <textarea
            type="text"
            defaultValue={translations.french.button}
            ref={french_button}
          ></textarea>
          <p>Button in english :</p>
          <textarea
            type="text"
            defaultValue={translations.english.button}
            ref={english_button}
          ></textarea>
          <p>Mail error in french :</p>
          <textarea
            type="text"
            defaultValue={translations.french.error_mail}
            ref={french_error_mail}
          ></textarea>
          <p>Mail error in english :</p>
          <textarea
            type="text"
            defaultValue={translations.english.error_mail}
            ref={english_error_mail}
          ></textarea>
          <p>Content error in french :</p>
          <textarea
            type="text"
            defaultValue={translations.french.error_content}
            ref={french_error_content}
          ></textarea>
          <p>Content error in english :</p>
          <textarea
            type="text"
            defaultValue={translations.english.error_content}
            ref={english_error_content}
          ></textarea>
          <p>Succes in french :</p>
          <textarea
            type="text"
            defaultValue={translations.french.succes}
            ref={french_succes}
          ></textarea>
          <p>Succes in english :</p>
          <textarea
            type="text"
            defaultValue={translations.english.succes}
            ref={english_succes}
          ></textarea>
        </fieldset>

        <fieldset className="recoPlace">
          {reco.map((thisReco, index) => (
            <fieldset className="updateReco" key={index}>
              <p>Recommendation in french :</p>
              <p>{thisReco.contentfr}</p>
              <p>Recommendation in english :</p>
              <p>{thisReco.contenteng}</p>
              <p>Author :</p>
              <p>{thisReco.author}</p>
              <p>Link :</p>
              <p>{thisReco.link}</p>
              <br />
              <button onClick={(evt) => deleteReco(evt, thisReco)}>
                Delete
              </button>
            </fieldset>
          ))}
          <fieldset className="updateReco">
            <p>Recommendation in french :</p>
            <textarea type="text" ref={french_recommendation}></textarea>
            <p>Recommendation in english :</p>
            <textarea type="text" ref={english_recommendation}></textarea>
            <p>Author :</p>
            <textarea type="text" ref={french_author}></textarea>
            <p>Link :</p>
            <textarea type="text" ref={french_link}></textarea>
            <br />
            <button onClick={(evt) => addReco(evt)}>Add</button>
          </fieldset>
        </fieldset>
        <p></p>
        <button onClick={(evt) => undo(evt)}>Cancel</button>
        <button onClick={(evt) => saveInfo(evt)}>Save</button>
      </div>
    </main>
  );
}

export default UpdateInfo;
