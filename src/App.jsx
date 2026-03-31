import React from 'react'
import Nav from "./components/Navbar"
import Container from "./components/Container"
import About from "./components/About"
import Modes from './components/modes'
import Numbers from './components/Numbers'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Nav/>
      <Container/>
      <About/>
      <Modes/>
      <Numbers/>
      <Footer/>
    </div>
  )
}

export default App

