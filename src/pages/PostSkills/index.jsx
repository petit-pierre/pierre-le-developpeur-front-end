import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  setLikeThunk,
  setSkillThunk,
  putSkillThunk,
} from "../../thunkActionsCreator";

function PostSkills() {
  const { skillId } = useParams();
  const isNew = skillId === "newOne";

  const skills = useSelector((state) => state.data.skills);
  const token = useSelector((state) => state.data.token);
  const currentSkill = isNew ? null : skills.find((sk) => sk._id === skillId);

  const frenchTitle = useRef();
  const englishTitle = useRef();
  const link = useRef();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Génère et nettoie l'aperçu local quand un fichier est choisi
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  if (token === null) {
    return <Navigate to="../404/" replace={true} />;
  }

  async function saveSkill(evt) {
    evt.preventDefault();

    if (
      !frenchTitle.current.value.trim() ||
      !englishTitle.current.value.trim() ||
      (isNew && !file)
    ) {
      alert("Champs incomplets (n'oublie pas l'image).");
      return;
    }

    setIsSubmitting(true);

    try {
      let pictureUrl = currentSkill?.picture_url || "";
      let pictureId = currentSkill?.picture_id || "";

      // 1. Upload de la nouvelle image si un fichier a été sélectionné
      if (file) {
        const formData = new FormData();
        formData.append("image", file);

        const uploadRes = await fetch(
          "https://api.pierre-le-developpeur.com/api/pictures",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: formData,
          },
        );

        if (!uploadRes.ok) {
          throw new Error(`Erreur upload image : ${uploadRes.status}`);
        }

        const data = await uploadRes.json();

        pictureUrl = data.imageUrl;
        pictureId = data._id;

        // Si on modifie une skill existante, on supprime l'ancienne image
        if (!isNew && currentSkill?.picture_id) {
          await fetch(
            `https://api.pierre-le-developpeur.com/api/pictures/${currentSkill.picture_id}`,
            {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          ).catch(() => {});
        }
      }

      const skill = {
        french_title: frenchTitle.current.value,
        english_title: englishTitle.current.value,
        picture_url: pictureUrl,
        picture_id: pictureId,
        links: link.current.value || "none",
      };

      // 2. Création des likes puis sauvegarde de la skill
      if (isNew) {
        const likes = {
          title: skill.french_title,
          likes: 0,
        };
        const setLikesResult = await dispatch(setLikeThunk(likes, token));
        skill.likes_id = setLikesResult._id;

        await dispatch(setSkillThunk(skill, token));
      } else {
        await dispatch(putSkillThunk(skill, token, skillId));
      }

      navigate("/User");
    } catch (error) {
      console.error("Erreur lors de l'enregistrement :", error);
      alert("Une erreur est survenue lors de l'enregistrement.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function cancelSkill(evt) {
    evt.preventDefault();
    navigate("/User");
  }

  const displayedImage = preview || currentSkill?.picture_url;

  return (
    <div style={{ marginTop: "20dvh" }} className="postSkills">
      <p>title in french :</p>
      <input
        type="text"
        ref={frenchTitle}
        defaultValue={currentSkill?.french_title || ""}
      />

      <p>title in english :</p>
      <input
        type="text"
        ref={englishTitle}
        defaultValue={currentSkill?.english_title || ""}
      />

      <p>link to certificate (optional) :</p>
      <input
        type="text"
        ref={link}
        defaultValue={currentSkill?.links || "none"}
      />

      <p>picture :</p>
      <input
        type="file"
        accept="image/png, image/jpeg, image/webp"
        onChange={(e) => setFile(e.target.files[0] || null)}
      />

      {displayedImage && <img src={displayedImage} alt="logo" />}

      <div>
        <button onClick={saveSkill} disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save"}
        </button>
        <button onClick={cancelSkill} disabled={isSubmitting}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default PostSkills;
