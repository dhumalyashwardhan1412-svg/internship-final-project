import "./Earth3D.css";

function Earth3D() {
  return (
    <div className="earth-card">
      <h2>🌍 Earth View</h2>

      <div className="earth-container">
        <img
          src="/earth.jpg"
          alt="Earth"
          className="earth-image"
        />
      </div>
    </div>
  );
}

export default Earth3D;