import { useParams, useNavigate } from "react-router-dom";
import { days } from "../data/days";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function DayFlow() {
  const { index } = useParams();
  const navigate = useNavigate();
  const i = parseInt(index);

  const [direction, setDirection] = useState(1);

  const day = days[i];

  /* ---------------- TENOR GIF MAP ---------------- */

  const gifMap = {
    "Rose Day 🌹": "12053814847638028030",
    "Propose Day 💍": "14898040",
    "Chocolate Day 🍫": "22239506",
    "Teddy Day 🧸": "17947641449010092768",
    "Promise Day 🤝": "17650970414552403520",
    "Hug Day 🤗": "22393743",
    "Kiss Day 💋": "25258331",
  };

  /* ----------- Reload Tenor Embed on Page Change ----------- */

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://tenor.com/embed.js"]'
    );

    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.src = "https://tenor.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, [i]);

  /* ---------------- NAVIGATION ---------------- */

  const handleNext = () => {
    setDirection(1);
    if (i < days.length - 1) {
      navigate(`/day/${i + 1}`);
    } else {
      navigate("/final");
    }
  };

  const handlePrev = () => {
    setDirection(-1);
    navigate(`/day/${i - 1}`);
  };

  /* ---------------- PAGE FLIP ANIMATION ---------------- */

  const variants = {
    enter: (direction) => ({
      rotateY: direction > 0 ? -180 : 180,
      opacity: 0.3,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      rotateY: direction > 0 ? 180 : -180,
      opacity: 0.3,
    }),
  };

  return (
    <div className="page">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={i}
          className="card"
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.45,
            ease: "easeInOut",
          }}
        >
          {/* -------- Day Title -------- */}
          <h2>{day.name}</h2>

          {/* -------- Tenor GIF -------- */}
          <iframe
            src={`https://tenor.com/embed/${gifMap[day.name]}`}
            width="250"
            height="250"
            allowFullScreen
            title="gif"
            style={{
              borderRadius: "12px",
              margin: "20px auto",
              display: "block",
              border: "none",
            }}
          ></iframe>

          {/* -------- Message -------- */}
          <p>{day.message}</p>

          {/* -------- Buttons -------- */}
          {i > 0 && <button onClick={handlePrev}>⬅ Back</button>}

          <button onClick={handleNext}>
            {i === days.length - 1 ? "Go To Valentine ❤️" : "Next ➡"}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
