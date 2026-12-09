import { useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import "./index.css";
import DeleteProject from "../../components/DeleteProject";
import DeleteSkill from "../../components/DeleteSkill";
import DeleteTool from "../../components/DeleteTool";
import DeleteSlide from "../../components/DeleteSlide";
import { useState } from "react";

function User() {
  const token = useSelector((state) => state.data.token);
  const [isRefreshing, setIsRefreshing] = useState(false);

  if (token === null) {
    return <Navigate to="../404/" replace={true} />;
  }

  const refresh = async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch(
        `https://api.pierre-le-developpeur.com/api/cache/refresh`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      alert("Cache rafraîchi avec succès !");
    } catch (error) {
      console.error("Erreur lors du rafraîchissement du cache :", error);
      alert("Impossible de rafraîchir le cache.");
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <main className="mainDashboard">
      <h1 className="dashboard">Dashboard</h1>
      <button
        className="refresh"
        onClick={() => refresh()}
        disabled={isRefreshing}
      >
        {isRefreshing ? "Rafraîchissement..." : "Refresh cache"}
      </button>
      <fieldset>
        <h3>Projects</h3>
        <button>
          <Link to="/PostProject/newOne">Post new project</Link>
        </button>
        <DeleteProject />
      </fieldset>
      <fieldset>
        <button>
          <Link to="/PostSkills/newOne">Post new skill</Link>
        </button>
        <DeleteSkill />
      </fieldset>
      <fieldset>
        <button>
          <Link to="/PostTools/newOne">Post new tool</Link>
        </button>
        <DeleteTool />
      </fieldset>
      <fieldset>
        <Link to="/UpdateInfo">Update info</Link>
      </fieldset>
      <fieldset>
        <Link to="/PostSliders">Post new slide</Link>
      </fieldset>
      <fieldset>
        <DeleteSlide />
      </fieldset>
    </main>
  );
}

export default User;
