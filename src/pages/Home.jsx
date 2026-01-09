import React from 'react'
import Carousel from '../components/Carousel'
import Services from '../components/Services'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import imageFour from '../images/imageFour.jpg'
import imageFive from '../images/imageFive.jpg'
import imageSix from '../images/imageSix.jpg'
import imageNine from '../images/imageNine.jpg'
import imageTen from '../images/imageTen.jpg'
import imageEleven from '../images/imageEleven.jpg'

const Home = () => {
  return (
    <div>
      <Carousel/>

      <div id="services">
        <Services title="Our Service" 
        bodyOne="Goods Shipping" bodyTwo="Flying Boat" bodyThree="Yatch Party"
        textOne="Some quick example text to build on the card title and make up the bulk of the."
        textTwo="fast paced flying boat experience for you blah blah blah blah blah blah blah "
        textThree="You don't want to miss out on all the fun you can have partying in our Yatch"
        imageFour={imageFour}
        imageFive={imageFive}
        imageSix={imageSix}/>        
      </div>

      <div>
          <Services bodyOne="Ocean Sail" bodyTwo="Boat Cruise" bodyThree="Indoor Ceremony"
        textOne="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro at nesciunt"
        textTwo="Boat cruise is not good for you, don't try it even when you feel tempted to!!!"
        textThree="reachout to us if you wish to experience what a sea like ceremony looks like"
        imageFour={imageNine}
        imageFive={imageTen}
        imageSix={imageEleven}/>      
      </div>
      <div id="about">
        <About/>
      </div>
      <div id="contact">
        <Contact/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home
