import { useState } from "react";
import Scene from "./Scene";
import Dieline2D from "./components/Dieline2D";

export default function App() {
  const [dielineImage, setDielineImage] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setDielineImage(URL.createObjectURL(file));
    }
  };

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>

      {/* Big centered title */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "white",
          fontSize: "32px",
          fontWeight: "bold",
          letterSpacing: "1px",
          zIndex: 200,
          textAlign: "center",
        }}
      >
        SiviQuantLabs Challenge
      </div>

      <div style={{ width: "100%", height: "100%", display: "flex" }}>

        {/* LEFT: 2D Dieline */}
        <div
          style={{
            width: "50%",
            height: "100%",
            background: "#111",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRight: "1px solid #333",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "80px",
              left: "20px",
              color: "white",
              fontSize: "20px",
              fontWeight: "bold",
              zIndex: 100,
            }}
          >
            2D Dieline
          </div>

          {/* File chooser */}
          <div style={{ position: "absolute", top: "120px", left: "20px", zIndex: 100 }}>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ color: "white", fontSize: "13px" }}
            />
          </div>

          {/* Show uploaded image if chosen, otherwise the SVG net */}
          {dielineImage ? (
            <img
              src={dielineImage}
              alt="Uploaded Dieline"
              style={{ maxWidth: "80%", maxHeight: "70%", objectFit: "contain" }}
            />
          ) : (
            <Dieline2D />
          )}
        </div>

        {/* RIGHT: 3D Box */}
        <div style={{ width: "50%", height: "100%", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              top: "80px",
              left: "20px",
              color: "white",
              fontSize: "20px",
              fontWeight: "bold",
              zIndex: 100,
            }}
          >
            3D Box
          </div>
          <Scene />
        </div>
      </div>
    </div>
  );
}