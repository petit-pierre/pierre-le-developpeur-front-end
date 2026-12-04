import "./index.css";
import CofeePic from "./cofee.png";

function Cofee() {
  return (
    <div className="cofeeContainer">
      <img src={CofeePic} className="cofee" alt="cofee"></img>
      <div className="smoke">
        <div className="cofeeSmoke"></div>
        <div className="cofeeSmoke secondSmoke"></div>
        <div className="cofeeSmoke"></div>
      </div>
    </div>
  );
}

export default Cofee;
