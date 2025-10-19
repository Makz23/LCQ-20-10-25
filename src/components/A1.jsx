import React from 'react'
import { Link } from "react-router-dom";

function A1() {
  return (  <>    
  <div className="container">
        <div className="content">
            <div className="section">
                <h2>Doświadczenie zawodowe</h2>
                
                <div className="experience-item">
                    <h3>Obibokowanie się</h3>
                    <div className="company"> Min. Maxing </div>
                    <div className="date">2014 - obecnie</div>
                    <p>Wyciąganie maksymalnego wynagrodzenia z minimalnego wysiłku</p>
                </div>

                <div className="experience-item">
                    <h3>Programowanie</h3>
                    <div className="company">Projekty własne</div>
                    <div className="date">2022 - obecnie</div>
                    <p>Tworzenie projektów własnych (widocznych na githubie). M.in. gry w pythonie</p>
                </div>
            </div>
        </div>
    </div>,
    <Link to="/a2" className="scroll-top">→</Link>
    </>)
}

export default A1