import { useSelector } from "react-redux";
import "./index.css";
import LikeButton from "../../components/LikeButton";
import AreaForText from "../AreaForText";

export default function Reco() {
  const likes = useSelector((state) => state.data.likes);
  const translations = useSelector((state) => state.data.translations);

  return (
    <div className="reco">
      <span id="reco" className="recoAnchor"></span>
      <div className="recoTxt">
        <AreaForText
          props={{
            french: translations.recommendation[0].contentfr,
            english: translations.recommendation[0].contenteng,
            likes: null,
            links: null,
            edit: false,
            style: "empty",
            id: "home02",
            sign: true,
            author: translations.recommendation[0].author,
            authorLink: translations.recommendation[0].link,
          }}
        ></AreaForText>
      </div>

      <LikeButton propsLike={{ id: likes[4]._id, color: "black" }}></LikeButton>
    </div>
  );
}
