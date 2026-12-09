import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteLikesThunk,
  deletePictureThunk,
  deleteSkillThunk,
} from "../../thunkActionsCreator";

function DeleteSkill() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { skillId } = useParams();

  const skills = useSelector((state) => state.data.skills);
  const token = useSelector((state) => state.data.token);
  const skill = skills.find((s) => s._id === skillId);

  const [isDeleting, setIsDeleting] = useState(false);

  if (token === null) {
    return <Navigate to="../404/" replace={true} />;
  }

  // Évite un crash si la skill vient d'être retirée du store ou si l'URL est invalide
  if (!skill) {
    return <Navigate to="/User" replace={true} />;
  }

  function goBack() {
    navigate("/User");
  }

  async function deleteSkill() {
    setIsDeleting(true);

    const { _id, likes_id, picture_id } = skill;

    try {
      // 1. Supprime l'image côté API si picture_id est bien un _id MongoDB
      if (picture_id && /^[0-9a-fA-F]{24}$/.test(picture_id)) {
        await dispatch(deletePictureThunk(picture_id, token));
      }

      // 2. Supprime le compteur de likes associé
      if (likes_id) {
        await dispatch(deleteLikesThunk(likes_id, token));
      }

      // 3. Supprime la skill (et la retire immédiatement du store via removeSkill)
      const deleteSkillResult = await dispatch(deleteSkillThunk(_id, token));
      if (!deleteSkillResult) {
        throw new Error("Erreur lors de la suppression de la skill");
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
      <p>Confirmez-vous la suppression de ce skill : {skill.french_title} ?</p>
      <button onClick={deleteSkill} disabled={isDeleting}>
        {isDeleting ? "Suppression..." : "OUI"}
      </button>
      <button onClick={goBack} disabled={isDeleting}>
        NON
      </button>
    </div>
  );
}

export default DeleteSkill;
