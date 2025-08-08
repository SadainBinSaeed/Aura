import React from 'react'
import './input.css'
import Header from './components/Header'
import AuroApp from './components/AuroApp'
import AuraWorks from './components/AuraWorks'
import Real from './components/Real'
import Discover from './components/Discover'
import Sliders from './components/Sliders'
import TestimonialSlider from './components/TestimonialSlider'
import Form from './components/Form'
import Footer from './components/Footer'
import MultiDropdown from './components/MultiDropdown'




const App = () => {
  return (
    <div>
    
      <Header/>
      <AuroApp/>
      <AuraWorks/>
      <Real/>
      <Sliders/>
      <MultiDropdown/>
      <Discover/>
     <TestimonialSlider/>
      <Form/>
      <Footer/> 
    </div>
  )
}

export default App
