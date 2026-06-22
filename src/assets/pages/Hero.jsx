import React from "react";
import profilepic from "../image/profile.webp"

function Hero(){
    return(
    
<div className="flex items-center justify-between h-[600px] w-full px-16 text-white">

  {/* Left content */}
  <div className="max-w-xl space-y-6">

    <h2 className="text-4xl font-bold">
      Krishna Giri
    </h2>

    <h3 className="text-lg text-green-100 leading-relaxed">
      Experienced legal support you can trust when it matters most.
    </h3>

    <button className="bg-white text-green-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow">
      Book Consultation
    </button>

  </div>

  {/* Right image */}
  <div>
    <img 
      src={profilepic} 
      alt="lawyer" 
      className="w-80 md:w-96 h-auto object-cover rounded-lg shadow-lg"
    />
  </div>

</div>)
}
export default Hero;