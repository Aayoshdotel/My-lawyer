import React from "react";
import NavBar from "./assets/pages/navbar";
import Hero from "./assets/pages/Hero";

function App(){
  return (
  <div className="bg-green-900 min-h-screen">
    <NavBar/>
    <div className="pt-12 px-20">
      <Hero/>
    </div>

  </div>
)
}

export default App;