import { useState } from "react";
import amclogo from '../NavSection/amclogo.png'
import LoginPage from '../LoginPage/login.jsx'

import { Link } from "react-router-dom";
import { VscAccount } from "react-icons/vsc";
import { IoIosLogIn } from "react-icons/io";
import { RiLogoutBoxFill } from "react-icons/ri";
import { PiUploadSimpleBold } from "react-icons/pi";










export default function Navbar(images) {
    const [open,setOpen]=useState(false)
    const [customerclick,setCustomer]=useState(false)
    
  
console.log(images);
  return (
    <div>
    <nav className="w-full bg-blue-300 shadow-sm border ">
      <div className="mx-auto max-w-7xl px-6 flex flex-row justify-between">
        <img src={amclogo} className="h-20 w-20 m-3 rounded-full"/>
        
        
        
        
               
        
        <div className="mt-13">
           <button type="button" className="text-lg mb-1 " onClick={()=>setOpen(!open)}> Settings
                      <span className="text-sm">▼</span>

           </button>
           
           {open&&
              (
               <>
                
              <div className="flex flex-col m-3">
                <div className=" block px-4 py-2 flex flex-row  hover:bg-green-100">
                  <PiUploadSimpleBold className="m-1" />
                  <a href="/uploadimg"  > upload image</a>
                </div>
                
           
               <a  href="/login" className="block px-4 py-2 hover:bg-green-100 flex flex-row" ><span className="m-1"><IoIosLogIn />
                </span>Logout</a>
                              
                             
                </div>
                </>
              )
           }
          
        </div>
        
        
        
      </div>
    </nav>
     
      
        
    </div>
  );
}

        
    



