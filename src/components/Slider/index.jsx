import { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useSwipeable } from "react-swipeable";
import "./index.css";
import ArrowLeft from "./arrow_left.png";
import ArrowRight from "./arrow_right.png";

function Slider({ sliders, mini }) {
  const language = useSelector((state) => state.data.language);

  const sortedSlider = useMemo(() => {
    const base = sliders.length === 2 ? [...sliders, ...sliders] : sliders;
    return base.map((slide, index) => ({ ...slide, index }));
  }, [sliders]);

  const total = sortedSlider.length;
  const [selected, setSelected] = useState(0);
  const [direction, setDirection] = useState(null);
  const [cooldown, setCooldown] = useState(false);
  const cooldownRef = useRef(null);

  const previous = (selected - 1 + total) % total;
  const next = (selected + 1) % total;

  const goTo = (dir) => {
    if (cooldown || total <= 1) return;

    setCooldown(true);
    setDirection(dir);
    setSelected((prev) =>
      dir === "next" ? (prev + 1) % total : (prev - 1 + total) % total,
    );

    cooldownRef.current = setTimeout(() => {
      setCooldown(false);
    }, 1000);
  };

  const previousPicture = () => goTo("prev");
  const nextPicture = () => goTo("next");

  const nextRef = useRef(nextPicture);
  nextRef.current = nextPicture;

  useEffect(() => {
    if (!mini || total <= 1) return;
    const id = setInterval(() => nextRef.current(), 6000);
    return () => clearInterval(id);
  }, [mini, total]);

  useEffect(() => {
    return () => clearTimeout(cooldownRef.current);
  }, []);

  const handlers = useSwipeable({
    onSwipedLeft: () => !mini && nextPicture(),
    onSwipedRight: () => !mini && previousPicture(),
    swipeDuration: Infinity,
    preventScrollOnSwipe: true,
  });

  const getSlideProps = (index) => {
    const baseClass = mini ? "sl" : "slMax sl";

    if (direction === null) {
      if (index === 0) return { className: baseClass, style: undefined };
      if (!mini && index === total - 1) {
        return { className: `${baseClass} beforStart`, style: undefined };
      }
      return { className: `${baseClass} start`, style: undefined };
    }

    if (index === selected) {
      return {
        className: `${baseClass} selected`,
        style: { opacity: 1, zIndex: 2 },
      };
    }
    if (index === previous) {
      return {
        className: `${baseClass} previous`,
        style: { opacity: 1, zIndex: direction === "next" ? 2 : 0 },
      };
    }
    if (index === next) {
      return {
        className: `${baseClass} next`,
        style: { opacity: 1, zIndex: direction === "prev" ? 2 : 0 },
      };
    }

    return { className: baseClass, style: { opacity: 0, zIndex: 0 } };
  };

  const dotsCount = sliders.length === 2 ? 2 : total;
  const activeDot = sliders.length === 2 ? selected % 2 : selected;

  return (
    <div className="sliderField sliderContainer">
      <div className="inner" {...handlers}>
        {sortedSlider.map((slide) => {
          const { className, style } = getSlideProps(slide.index);

          return (
            <div key={slide.index} className={className} style={style}>
              <img
                className={mini ? "carousel-img-mini" : "carousel-img"}
                src={slide.picture}
                alt={slide.alt}
                style={{ zIndex: 2 }}
              />
              {!mini && slide.french_content !== "nothing" && (
                <div className="sliderTextDiv">
                  <p className="sliderContent">
                    {language === "FR"
                      ? slide.french_content
                      : slide.english_content}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {total > 1 && !mini && (
        <div className="arrowAndCounter">
          <button
            tabIndex={0}
            className={`buttonArrow arrowLeft${
              cooldown && direction === "prev" ? " cooldown" : ""
            }`}
            onClick={previousPicture}
          >
            <img
              className="leftArrow"
              src={ArrowLeft}
              alt="flèche vers la gauche"
            />
          </button>

          <button
            tabIndex={0}
            className={`buttonArrow arrowRight${
              cooldown && direction === "next" ? " cooldown" : ""
            }`}
            onClick={nextPicture}
          >
            <img
              className="rightArrow"
              src={ArrowRight}
              alt="flèche vers la droite"
            />
          </button>

          <div className="counter">
            {Array.from({ length: dotsCount }, (_, i) => (
              <div
                key={i}
                className={`dot${i === activeDot ? " dotSelected" : ""}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Slider;
