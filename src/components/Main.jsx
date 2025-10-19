import React from "react";
import { Link } from "react-router-dom";

function Main() {
  return (
    <>
      <div className="container">
        <div className="content">
          <div className="section about">
            <h2>O mnie</h2>
            <p>
              Cześć, jestem Maks. Kocham rywalizacje oraz samokształcenie m.in.
              w grach komputerowych. Nic nie zatrzyma mnie, jeśli dotyczy to
              czegoś co mnie obchodzi. Moje zainteresowania to m.in.
              programowanie, komputery, gry komputerowe, esport, siłownia,
              filozofia, gotowanie oraz oglądanie i zgłębianie mediów jak
              filmy/seriale/anime.
            </p>

            <div className="video-container">
            <iframe width="663" height="829" src="https://www.youtube.com/embed/vx-nqVT1inQ" 
            title="5k buck competitive scrimage - r6s clip #shorts #clips #rainbowsix #jynxzi #rainbowsixsiege #r6s" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerpolicy="strict-origin-when-cross-origin" 
            allowfullscreen>
            </iframe>
            </div>

            <p>**DODATKOWY MEM**:</p>
            <div className="video-container">
            <iframe
            src="https://www.youtube.com/embed/cISYzA36-ZY?start=84"
            title="American Psycho - Business Card Scene"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
            </iframe>
            </div>
          </div>
        </div>
      </div>

      <Link to="/a1" className="scroll-top">
        →
      </Link>
    </>
  );
}

export default Main;
