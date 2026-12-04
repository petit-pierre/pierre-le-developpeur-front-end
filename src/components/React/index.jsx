import "./index.css";

function React() {
  const handleClick = () => {
    if (window.innerHeight > window.innerWidth) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };
  return (
    <div className="ReactContainer" onClick={handleClick}>
      <div></div>
      <div></div>
      <div></div>
      <span></span>
    </div>
  );
}

export default React;
