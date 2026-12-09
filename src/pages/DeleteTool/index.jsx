import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteLikesThunk,
  deletePictureThunk,
  deleteToolThunk,
} from "../../thunkActionsCreator";

function DeleteTool() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { toolId } = useParams();

  const tools = useSelector((state) => state.data.tools);
  const token = useSelector((state) => state.data.token);
  const tool = tools.find((t) => t._id === toolId);

  const [isDeleting, setIsDeleting] = useState(false);

  if (token === null) {
    return <Navigate to="../404/" replace={true} />;
  }

  // Évite un crash si le tool vient d'être retiré du store ou si l'URL est invalide
  if (!tool) {
    return <Navigate to="/User" replace={true} />;
  }

  function goBack() {
    navigate("/User");
  }

  async function deleteTool() {
    setIsDeleting(true);

    const { _id, likes_id, picture_id } = tool;

    try {
      // 1. Supprime l'image côté API si picture_id est bien un _id MongoDB
      if (picture_id && /^[0-9a-fA-F]{24}$/.test(picture_id)) {
        await dispatch(deletePictureThunk(picture_id, token));
      }

      // 2. Supprime le compteur de likes associé
      if (likes_id) {
        await dispatch(deleteLikesThunk(likes_id, token));
      }

      // 3. Supprime le tool (et le retire immédiatement du store via removeTool)
      const deleteToolResult = await dispatch(deleteToolThunk(_id, token));
      if (!deleteToolResult) {
        throw new Error("Erreur lors de la suppression du tool");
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
      <p>Confirmez-vous la suppression de ce tool : {tool.title} ?</p>
      <button onClick={deleteTool} disabled={isDeleting}>
        {isDeleting ? "Suppression..." : "OUI"}
      </button>
      <button onClick={goBack} disabled={isDeleting}>
        NON
      </button>
    </div>
  );
}

export default DeleteTool;
