import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="card">
        <h1>🌿 Homeopathic Love Clinic</h1>
        <p>Case: Chronic Love Disorder</p>

        <button onClick={() => navigate("/day/0")}>
          Start Taking Case 💚
        </button>
      </div>
    </div>
  );
}
