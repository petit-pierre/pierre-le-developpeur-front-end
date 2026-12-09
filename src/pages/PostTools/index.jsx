import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  setLikeThunk,
  setToolThunk,
  putToolThunk,
  deletePictureThunk,
} from "../../thunkActionsCreator";

const CATEGORIES = ["Design", "Front-end", "Back-end"];

function PostTools() {
  const { ToolId } = useParams();
  const isNew = ToolId === "newOne";

  const tools = useSelector((state) => state.data.tools);
  const token = useSelector((state) => state.data.token);
  const currentTool = isNew ? null : tools.find((tl) => tl._id === ToolId);

  const titleRef = useRef();
  const linkRef = useRef();

  const [selectedCategory, setSelectedCategory] = useState(
    currentTool?.categorie || "",
  );
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Synchronise la catégorie si le store Redux charge après le montage
  useEffect(() => {
    if (currentTool?.categorie) {
      setSelectedCategory(currentTool.categorie);
    }
  }, [currentTool]);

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

  async function saveTool(evt) {
    evt.preventDefault();

    if (
      !titleRef.current.value.trim() ||
      !selectedCategory ||
      (isNew && !file)
    ) {
      alert("Champs incomplets (titre, catégorie et image requis).");
      return;
    }

    setIsSubmitting(true);

    try {
      let pictureUrl = currentTool?.picture_url || "";
      let pictureId = currentTool?.picture_id || "";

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

        // Si on modifie un outil existant, on supprime l'ancienne image
        if (
          !isNew &&
          currentTool?.picture_id &&
          /^[0-9a-fA-F]{24}$/.test(currentTool.picture_id)
        ) {
          await dispatch(deletePictureThunk(currentTool.picture_id, token));
        }
      }

      const tool = {
        title: titleRef.current.value,
        categorie: selectedCategory,
        picture_url: pictureUrl,
        picture_id: pictureId,
        links: linkRef.current.value || "none",
      };

      // 2. Création des likes puis sauvegarde de l'outil (hydratation directe du store via les thunks)
      if (isNew) {
        const likes = {
          title: tool.title,
          likes: 0,
        };
        const setLikesResult = await dispatch(setLikeThunk(likes, token));
        if (!setLikesResult) throw new Error("Erreur création likes");
        tool.likes_id = setLikesResult._id;

        const toolResult = await dispatch(setToolThunk(tool, token));
        if (!toolResult) throw new Error("Erreur création tool");
      } else {
        const toolResult = await dispatch(putToolThunk(tool, token, ToolId));
        if (!toolResult) throw new Error("Erreur modification tool");
      }

      navigate("/User");
    } catch (error) {
      console.error("Erreur lors de l'enregistrement :", error);
      alert("Une erreur est survenue lors de l'enregistrement.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function cancelTool(evt) {
    evt.preventDefault();
    navigate("/User");
  }

  const displayedImage = preview || currentTool?.picture_url;

  return (
    <div style={{ marginTop: "20dvh" }} className="postTools">
      <p>title :</p>
      <input
        type="text"
        ref={titleRef}
        defaultValue={currentTool?.title || ""}
      />

      <p>categorie :</p>
      {CATEGORIES.map((cat) => (
        <div key={cat}>
          <input
            id={`cat-${cat}`}
            className="categorie"
            type="radio"
            name="categorie"
            value={cat}
            checked={selectedCategory === cat}
            onChange={(e) => setSelectedCategory(e.target.value)}
          />
          <label htmlFor={`cat-${cat}`}>{cat}</label>
        </div>
      ))}

      <p>link to certificate (optional) :</p>
      <input
        type="text"
        ref={linkRef}
        defaultValue={currentTool?.links || "none"}
      />

      <p>picture :</p>
      <input
        type="file"
        accept="image/png, image/jpeg, image/webp"
        onChange={(e) => setFile(e.target.files[0] || null)}
      />

      {displayedImage && <img src={displayedImage} alt="logo" />}

      <div>
        <button onClick={saveTool} disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save"}
        </button>
        <button onClick={cancelTool} disabled={isSubmitting}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default PostTools;
