import Navbar from "../NavSection/Navbar";
import Sidebar from "../Sidebar/Side";
import Customer from "../CustomerAdd/Customer";
import Profile from "../ProfileSec/Profile";
import { useNavigate,Link } from "react-router-dom";
import amclogo from "../NavSection/amclogo.png";
import { useState } from "react";
import { RiLogoutBoxFill } from "react-icons/ri";
import Customertable from "../CustomerTable/Customertable";
import Service from '../ServiceRegistration/Service'
import Createamc from '../CreateAmc/Createamc'




const customerconstrains = {
  a: "add",
  b: "create",
  c:"table",
  d:"createservice",
  e:"createamc"
};



export default function Home() {
  const navigate = useNavigate();
 
  

  const handleLogout = () => {
    // optional: clear auth data
    // localStorage.clear();
    navigate("/login");
  };

 /* const renderCustomerContent = () => {
    if (active === customerconstrains.a) return <Customer getservicedata={getservicedata}  />;
    if (active === customerconstrains.b) return <Profile />;
    //if(active===customerconstrains.b)  navigate("/profile")//
    if(active===customerconstrains.c) return <Customertable />;
    if(active===customerconstrains.d) return <Service setServiceFormdata={setServiceFormdata}/>;
   
    if(active===customerconstrains.e) return <Createamc/>
   
   
    
  };*/

  

 
 

 
 
 
  return (
    
    <div>
      {/* NAVBAR */}
      <nav className="w-full bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-6 flex justify-between items-center">
          <img src={amclogo} alt="logo" className="h-12" />

          <button
            type="button"
            className="flex items-center gap-2 text-red-600"
            onClick={handleLogout}
          >
            <RiLogoutBoxFill />
            Logout
          </button>
        </div>
      </nav>

      
    </div>
    
  );
}
