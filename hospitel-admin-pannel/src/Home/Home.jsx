import React from 'react'
import Navbar from '../navbar/navbar'
import Hero from '../Hero/Hero'
import Footer from '../footer/Footer'
import Helper from '../Helper/Helper'
import { useUser} from "@clerk/clerk-react";
import Contact from '../contact/contact'


const Home = () => {

  const { user } = useUser()

  return (
    <div>
       <Navbar />
        <Hero />
        { user ? 
        <>
          <Helper />
         <Contact />
          <Footer />
        </> : ''}
    </div>
  )
}

export default Home
