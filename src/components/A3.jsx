import React from 'react'
import { Link } from "react-router-dom";

function A3() {
  return (  <>
      <div className="container">
          <div className="content">
              <div className="section">
                  <h2>Umiejętności techniczne</h2>
                  <div className="skills">
                      <div className="skill-category">
                          <h4>Narzędzia i technologie</h4>
                          <div className="skill-tags">
                              <span className="skill-tag">Git</span>
                              <span className="skill-tag">SQLite</span>
                              <span className="skill-tag">HTML5</span>
                              <span className="skill-tag">CSS3</span>
                              <span className="skill-tag">Word</span>
                              <span className="skill-tag">Excel</span>
                              <span className="skill-tag">Google presentations</span>
                              <span className="skill-tag">Google Sheets</span>
                              <span className="skill-tag">Davinci resolve</span>
                          </div>
                      </div>
                      
                      <div className="skill-category">
                          <h4>Frameworki i biblioteki</h4>
                          <div className="skill-tags">
                              <span className="skill-tag">React</span>
                              <span className="skill-tag">Node.js</span>
                              <span className="skill-tag">JSX</span>
                          </div>
                      </div>
                      
                      <div className="skill-category">
                          <h4>Języki programowania</h4>
                          <div className="skill-tags">
                              <span className="skill-tag">Python</span>
                              <span className="skill-tag">JavaScript</span>
                          </div>
                      </div>
                      <div className="skill-category">
                          <h4>Miękkie</h4>
                          <div className="skill-tags">
                              <span className="skill-tag">umiejętność pracy pod presją czasu i odporność na stres</span>
                              <span className="skill-tag">wypracowywanie kompromisów</span>
                              <span className="skill-tag">logiczne myślenie</span>
                              <span className="skill-tag">dobrze radzę sobie z “trudnymi” klientami</span>
                              <span className="skill-tag">szybko odnajduję się w nowym środowisku pracy.</span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>,
      <Link to="/" className="scroll-top">→</Link>
  </>)
}

export default A3