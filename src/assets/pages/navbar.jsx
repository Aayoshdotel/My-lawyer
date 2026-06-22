import React from "react";

function NavBar(){
    return(
<div className="bg-green-800 h-20 flex items-center justify-between px-10 shadow-md">
  

  <h1 className="text-xl font-bold text-white tracking-wide">
    Krishna Giri
  </h1>

 
  <ul className="flex items-center gap-8 text-lg text-white font-medium">
    <li>
      <a href="#" className="hover:text-gray-200 transition">
        About
      </a>
    </li>

    <li>
      <a href="#" className="hover:text-gray-200 transition">
        Services
      </a>
    </li>

    <li>
      <a
        href="#"
        className="bg-white text-green-700 px-5 py-2 rounded-full font-semibold hover:bg-gray-100 transition shadow"
      >
        Contact
      </a>
    </li>
  </ul>

</div>
    )
}
export default NavBar;