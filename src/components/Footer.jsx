import React from 'react'

const Bottom = () => {
  return (
    <div className='footer'>
      <div className="footer-left">
        <div className="left-top">
          <h3>Services</h3>
        </div>
        <div className="left-mid">
          <h4>Explore our full range of coaching, <br />training and tennis experiences. From <br />first serve to match point - we've <br /> got the right program for you.</h4>
        </div>
        <div className="left-foot">
          <button>Explore More <i class="ri-arrow-right-up-long-line"></i></button>
        </div>
      </div>

      <div className="footer-center">
        <div className="center-top">
          <h3>Training Program</h3>
        </div>
        <div className="center-bottom">
          <h4>Program designed for <br /> all ages and abilities.</h4>
          <i class="ri-arrow-right-up-long-line"></i>
        </div>
      </div>

      <div className="footer-right">
        <div className='img-container'>
          <div className='inner-elem'>
              <h3>Court Access</h3>
              <h4>Hourly Court Rental</h4>
          </div>
        </div>
        <div className="btm-container">
          <div className="top-text">
            <h5>Step into a space built for <br />players - to grow, compete, <br />and thrive.</h5>
          </div>
          <div className="btm-icon">
          <i class="ri-arrow-left-long-line"></i>
          <i class="ri-arrow-right-long-line"></i>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Bottom
