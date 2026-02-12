import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function FinalPage() {
  const [state, setState] = useState("initial");
  // initial | yes | no
  const navigate = useNavigate();

  /* ---------- Reload Tenor Script ---------- */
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
  }, [state]);

  /* ---------- Petal Shower ---------- */

  const createPetal = () => {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.innerHTML = "🌸";
    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.animationDuration = 3 + Math.random() * 2 + "s";
    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 5000);
  };

  const showerPetals = () => {
    for (let i = 0; i < 40; i++) {
      setTimeout(createPetal, i * 100);
    }
  };

  const handleYes = () => {
    setState("yes");
    showerPetals();
  };

  const handleNo = () => {
    setState("no");
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Valentine’s Day ❤️</h2>

        {state === "initial" && (
          <>
            <p>Will you be my lifelong constitutional remedy?</p>
            <button onClick={handleYes}>YES 💚</button>
            <button onClick={handleNo}>No 🙈</button>
          </>
        )}

        {state === "no" && (
          <>
            <p>Are you sure? 🥺</p>

            <iframe
              src="https://tenor.com/embed/13529335641756488175"
              width="250"
              height="250"
              allowFullScreen
              title="no-gif"
              style={{
                borderRadius: "12px",
                margin: "20px auto",
                border: "none",
              }}
            ></iframe>

            <button onClick={handleYes}>YES 💚</button>
          </>
        )}

        {state === "yes" && (
          <>
            <h3>You Said Yes! 🌸</h3>
            <p>
              Today my heart is completely healed, because it belongs to you.
            </p>

            <iframe
              src="https://tenor.com/embed/16519007316063629265"
              width="250"
              height="250"
              allowFullScreen
              title="yes-gif"
              style={{
                borderRadius: "12px",
                margin: "20px auto",
                border: "none",
              }}
            ></iframe>

            <button onClick={() => navigate("/")}>Go Back Home 🏡</button>
          </>
        )}
      </div>
    </div>
  );
}
