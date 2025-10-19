import React from 'react'
import { Link } from "react-router-dom";

function A2() {
return (
  <>
    <div className="container">
      <div className="content">
        <div className="section">
          <h2>Wykształcenie</h2>
          <div className="education-item">
            <h3>Profil MAT/FIZ/INF</h3>
            <div className="institution">LO 47 im. Stanisława Wyspiańskiego w WWie</div>
            <div className="date">2022 - 2025</div>
            <p>Z zaawansowanymi zajęciami informatyki oraz angielskiego. Specjalizacja w obijaniu się</p>
          </div>
        </div>
      </div>
    </div>
    <Link to="/a3" className="scroll-top">→</Link>
  </>
)
}

export default A2