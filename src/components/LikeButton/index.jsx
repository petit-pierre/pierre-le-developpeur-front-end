import { useState } from "react";
import { useSelector } from "react-redux";

import "./index.css";

import Like from "./logo like.png";

function LikeButton({ propsLike }) {
  const likes = useSelector((state) => state.data.likes);
  const [isChecked, setIsChecked] = useState(false);

  const found = likes.find((like) => like._id === propsLike.id);

  const sendLike = async (evt) => {
    evt.preventDefault();
    if (!found || isChecked) return;

    setIsChecked(true);
    setTimeout(() => {
      setIsChecked(false);
    }, 1200);

    await fetch(
      `https://api.pierre-le-developpeur.com/api/likes/${propsLike.id}`,
      {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json;charset=utf-8",
        },
        body: JSON.stringify({ likes: found.likes + 1 }),
      },
    );
  };

  if (!found) return null;

  return (
    <div className="likeContainer">
      <div className={`like likeColor${propsLike.color}`}>
        <p id={propsLike.id}>
          {Intl.NumberFormat("en-US", {
            notation: "compact",
            maximumFractionDigits: 2,
          }).format(found.likes)}
        </p>
        <button
          name={propsLike.id}
          className={`buttonLike button ${
            propsLike.color === "withe" ? "withLike " : ""
          }${propsLike.id}${isChecked ? " checked" : ""}`}
          onClick={sendLike}
          tabIndex={-1}
        >
          <div className="pocContain">
            <img src={Like} alt="logo like" className="logoLike" />
          </div>
        </button>
      </div>
    </div>
  );
}

export default LikeButton;
