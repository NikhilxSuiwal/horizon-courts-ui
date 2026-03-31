import React from 'react'

const Container = () => {
  return (
    <div className='main'>
      <div className="mid">
        <h1>Unleash Your Inner Champion Today. <br/> All In One Place.</h1>
        <p>Join the ultimate tennis experience - where passion meets performance. <br/> and every swing brings you closer to victory.</p>
        <button>Start your own journey</button>
      </div>
      <div className="left-bottom">
        <p>Train with real professionals. <br/> Get the real Results.</p>
        <div className="images">
            <img src="https://images.unsplash.com/photo-1517940310602-26535839fe84?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            <img src="https://images.unsplash.com/photo-1610189019389-975bbbc2f8f3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            <img src="https://images.unsplash.com/photo-1695999145978-93db7a9b3bda?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
        </div>
      </div>
      <div className="right-bottom">
        <h4>Instagram <i class="ri-arrow-right-up-line"></i></h4>
        <h4>Facebook <i class="ri-arrow-right-up-line"></i></h4>
        <h4>Tik Tok <i class="ri-arrow-right-up-line"></i></h4>
      </div>
    </div>
  )
}

export default Container
