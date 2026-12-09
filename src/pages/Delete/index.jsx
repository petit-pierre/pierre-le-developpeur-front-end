import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteLikesThunk,
  deletePictureThunk,
  deleteProjectThunk,
} from "../../thunkActionsCreator";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

function DeleteProject() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const projects = useSelector((state) => state.data.projects);
  const token = useSelector((state) => state.data.token);
  const project = projects.find((proj) => proj._id === id);

  const [isDeleting, setIsDeleting] = useState(false);

  if (token === null) {
    return <Navigate to="../404/" replace={true} />;
  }

  // Évite un crash si le projet vient d'être retiré du store ou si l'URL est invalide
  if (!project) {
    return <Navigate to="/User" replace={true} />;
  }

  function goBack() {
    navigate("/User");
  }

  async function deleteProject() {
    setIsDeleting(true);

    const {
      _id,
      likes_id,
      slider_likes_id,
      content_likes_id,
      sliders = [],
      details = [],
    } = project;

    try {
      // 1. Récupère tous les picture_id MongoDB valides (sliders + details, sans doublon)
      const pictureIds = [
        ...new Set(
          [...sliders, ...details]
            .map((item) => item?.picture_id)
            .filter((picId) => picId && OBJECT_ID_REGEX.test(picId)),
        ),
      ];

      if (pictureIds.length > 0) {
        await Promise.all(
          pictureIds.map((picId) => dispatch(deletePictureThunk(picId, token))),
        );
      }

      // 2. Supprime les 3 compteurs de likes associés en parallèle
      const likeIds = [likes_id, slider_likes_id, content_likes_id].filter(
        Boolean,
      );

      if (likeIds.length > 0) {
        await Promise.all(
          likeIds.map((likeId) => dispatch(deleteLikesThunk(likeId, token))),
        );
      }

      // 3. Supprime le projet (et le retire immédiatement du store via removeProject)
      const deleteProjectResult = await dispatch(
        deleteProjectThunk(_id, token),
      );
      if (!deleteProjectResult) {
        throw new Error("Erreur lors de la suppression du projet");
      }

      navigate("/User");
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
      alert("Une erreur est survenue lors de la suppression.");
      setIsDeleting(false);
    }
  }

  return (
    <div style={{ marginTop: "20dvh", textAlign: "center" }}>
      <h1>Oh non !!!!!!</h1>
      <p>
        Confirmez-vous la suppression de ce projet :{" "}
        {project.french_title || project.title} ?
      </p>
      <button onClick={deleteProject} disabled={isDeleting}>
        {isDeleting ? "Suppression..." : "OUI"}
      </button>
      <button onClick={goBack} disabled={isDeleting}>
        NON
      </button>
    </div>
  );
}

export default DeleteProject;
