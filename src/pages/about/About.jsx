/* eslint-disable global-require */
/* eslint-disable max-len */
import ReactGA from 'react-ga4';
import React, { useEffect } from 'react';
import { WEB_TITLE } from '../../components/appStrings';
import Contact from '../contact/Contact';
// import MA_ICON from '../../ma-flipped-transparent.png';
import './About.css';

function About() {
  useEffect(() => {
    // eslint-disable-next-line no-undef
    document.title = `${WEB_TITLE} | About`;
  }, []);

  useEffect(() => {
    // eslint-disable-next-line no-undef
    ReactGA.send(window.location.pathname + window.location.search);
  }, []);
  return (
    <div className="about">
      {/* <br />
      <hr /> */}
      <div>
        <div className="image-info">
          A few things:
          <br />
          <br />
          <div
            className="focused-content-wrapper fujifilm-body"
          >
            <div className="image-wrapper">
              <img
                className="focused-image fujifilm-photo"
                src={require('./assets/000-twbm.jpg')}
                alt="twbm"
              />
            </div>
            <div
              className="focused-image-description fujifilm-description"
            >
              <div className="image-title">
                {/* twbm */}
              </div>
            </div>
          </div>

          <ol style={{ listStyleType: 'square', listStylePosition: 'outside', paddingLeft: '2em' }}>
            <li>
              圖文並茂 (tú wén bìng mào) is a Chinese idiom describing the perfect harmony between text and visual elements, where both complement each other to elevate the overall impact. 
              This is one of my core artistic philosophies. To me, this concept transcends its literal definition. It is a piece of art itself and it does not strictly require the presence of both text and image.
              <br />
            </li>
            <li>
              Will try to keep the body of work regularly updated here and on ig.
              <br />
              (
              <a href="https://www.instagram.com/gr.xng/" target="_blank" rel="noopener noreferrer">
                <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
                <i className="bi bi-instagram"> @gr.xng</i>
              </a>
              )
            </li>
            <li>
              Most works with the&nbsp;
              <img src="/mu-2.png" alt="+" width={18} height={18} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
              icon are available for print. Please contact me for inquiries.
            </li>
          </ol>
          {/* <br /> */}
          Enjoy.
        </div>
        
        <span>
          -
          {' '}
          js
        </span>
        <Contact />
        <p>
          <img src="/ma-64x64.png" alt="馬" width={20} height={20} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
          &copy; 2026 mjs
        </p>
      </div>
      {/* <div className="bottom">
        <Contact />
      </div> */}
      {/* <div>
        <footer className="bottom-12">
          <p>&copy; 2026. All rights reserved.</p>
        </footer>
      </div> */}
    </div>
  );
}

export default About;
