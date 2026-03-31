import React from 'react'
import court from "../assets/court.png"

const Modes = () => {
  return (
    <div className='mode'>
      <div className="left-mode">
        <div className="up-img">
          <img src={court} alt="court" />
        </div>
        <div className="mid-para">
          <h4>  Professional hard courts <br /> <span> with tournament-grade <br /> lighting & climate control - <br /> play in </span> perfect conditions, in any season.  </h4>
        </div>
        <div className="btm-toggle">
          <div className="bottom-img">
            <div className="circle"></div>
          </div>
          <h4>Game Mode</h4>
        </div>
      </div>

      <div className="center-mode">
        <div className="center-text">
          <h3>Private & Group Lessons</h3>
        </div>
      </div>

      <div className="right-mode">
        <div className="top-mode">
          <h1>100+</h1>
          <h5>Pro Coaches</h5>
          <p>Certified professionals ready to boost your <br /> game from first serve to tournament level.</p>
        </div>

        <div className="bottom-mode">
          <div className="beginner">
            <h5>Beginner</h5>
            <div className='toggle-gray'>
              <div className='toggle-blue'></div>
              <h4>55</h4>
            </div>


          </div>

          <div className='inter'>
            <h5>Intermediate</h5>
            <div className="inter-toggle-gray">
            <div className="inter-toggle-blue"></div>
            </div>
            <h4>40</h4>
          </div>
          <div className='advance'>
            <h5>Advanced</h5>
            <div className="advance-toggle-gray">
            <div className="advance-toggle-blue"></div>
            </div>
            <h4>35</h4>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Modes
