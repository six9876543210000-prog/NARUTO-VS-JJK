import { useEffect, useState } from "react";

export default function App() {
  const [narutoX, setNarutoX] = useState(20);
  const [yujiX, setYujiX] = useState(70);
  const [narutoJump, setNarutoJump] = useState(false);
  const [yujiJump, setYujiJump] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      const key = e.key.toLowerCase();

      // Naruto controls
      if (key === "a") setNarutoX((x) => Math.max(5, x - 2));
      if (key === "d") setNarutoX((x) => Math.min(45, x + 2));

      if (key === "k") {
        setNarutoJump(true);
        setTimeout(() => setNarutoJump(false), 500);
      }

      // Yuji controls
      if (key === "arrowleft") setYujiX((x) => Math.max(55, x - 2));
      if (key === "arrowright") setYujiX((x) => Math.min(95, x + 2));

      if (key === ";") {
        setYujiJump(true);
        setTimeout(() => setYujiJump(false), 500);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div style={styles.container}>
      {/* Arena */}
      <div style={styles.arena} />

      {/* Naruto */}
      <div
        style={{
          ...styles.character,
          left: `${narutoX}%`,
          transform: narutoJump ? "translateY(-100px)" : "translateY(0)",
          background: "orange",
        }}
      >
        Naruto
      </div>

      {/* Yuji */}
      <div
        style={{
          ...styles.character,
          left: `${yujiX}%`,
          transform: yujiJump ? "translateY(-100px)" : "translateY(0)",
          background: "purple",
        }}
      >
        Yuji
      </div>

      {/* Title */}
      <div style={styles.title}>Chunin Exam Arena</div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(#87CEEB, #1a1a1a)",
    position: "relative",
    overflow: "hidden",
  },
  arena: {
    position: "absolute",
    bottom: "10%",
    left: "10%",
    width: "80%",
    height: "30%",
    background: "radial-gradient(circle, #d2b48c, #8b5a2b)",
    borderRadius: "50%",
    border: "5px solid #654321",
  },
  character: {
    position: "absolute",
    bottom: "25%",
    width: "80px",
    height: "100px",
    color: "white",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
    transition: "all 0.2s",
  },
  title: {
    position: "absolute",
    top: "20px",
    width: "100%",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    color: "white",
  },
};
