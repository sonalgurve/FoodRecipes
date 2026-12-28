import React from 'react'
import Hero from '../components/hero.jsx'
import RecipeCards from '../components/RecipesCard.jsx'
import Community from '../components/Community.jsx'
import Footer from '../components/Footer.jsx'

export default function home() {
  return (
   <>
  
     <Hero />
     <RecipeCards limit={3} />
     <Community />
     <Footer/>
     
   </>
  )
}
