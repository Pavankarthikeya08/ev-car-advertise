import React from 'react';
import image1 from '../assets/image1.png';
import image2 from '../assets/image2.png';
import image3 from '../assets/image3.png';
import vedio1 from '../assets/video1.mp4';
import './Back.css';

function Back({ index, plays, playit }) {
  return (
    <div className="back-wrapper" onClick={() => playit(!plays)}>
      {/* Always in the DOM */}
      <video autoPlay loop muted className={`back ${plays ? 'show' : 'hide'}`}>
        <source src={vedio1} type="video/mp4" />
      </video>
      <img src={image1} className={`back ${!plays && index === 0 ? 'show' : 'hide'}`} />
      <img src={image2} className={`back ${!plays && index === 1 ? 'show' : 'hide'}`} />
      <img src={image3} className={`back ${!plays && index === 2 ? 'show' : 'hide'}`} />
    </div>
  );
}

export default Back;
