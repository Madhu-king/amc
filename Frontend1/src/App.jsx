import react, { useState,useEffect } from 'react'
import axios from 'axios'
 

/*import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'*/

import Navbar from './Components/NavSection/Navbar.jsx'
import Home from './Components/Home/Home.jsx'
import LoginPage from './Components/LoginPage/login.jsx'
import Customer from './Components/CustomerAdd/Customer.jsx'
import Register from'./Components/RegisterPage/Register.jsx'
import Sidebar from './Components/Sidebar/Side.jsx'
import Service from "./Components/ServiceRegistration/Service.jsx"
import Profile from './Components/ProfileSec/Profile.jsx'
import CustomerTable from './Components/CustomerTable/Customertable.jsx'
import CreateAmc from './Components/CreateAmc/Createamc.jsx'
import Uploadimage from'./Components/UploadImg/Uploadimg.jsx'

import {Route,Routes} from 'react-router-dom'

import './App.css'

function App(){
  const [service,setService]=useState([])
  const [customerid,setCustomerId]=useState("")
 

 


  
  //console.log(service);//
  return(
    <>
    
    <Routes>
      <Route path="/dashboard" element={<div>
        <Navbar />
        <Sidebar/>
       
        
        </div>}/>
     
        
      <Route path="/login" element={
        <div>
          
          <LoginPage/>
      </div>}/>

   

     <Route path="/profile" element={<div>
      <Navbar/>
      <div className='flex flex-row'>
        <Sidebar/>
       <Profile/>
      </div>
      
     </div>}/>

     <Route path="/customertable" element={<div>
      <Navbar/>
      <div className='flex flex-row'>
        <Sidebar/>
         
        <CustomerTable/>
       
      </div>
      
     </div>}/>


      <Route path="/createservice" element={<div>
      <Navbar/>
      <div className='flex flex-row'>
        <Sidebar/>
        <Service setService={setService}/>
        
       
      </div>
      
     </div>}/>

     <Route path="/createamc" element={<div>
      <Navbar/>
      <div className='flex flex-row'>
        <Sidebar/>
        <CreateAmc serviceid={service.serviceid} customerid={customerid}/>
        
        
       
      </div>
      
     </div>}/>

      <Route path="/add" element={<div>
      <Navbar/>
      <div className='flex flex-row'>
        <Sidebar/>
        <Customer/>
        
        
       
      </div>
      
     </div>}/>
     

     <Route path="/add/customerform" element={<div>
      <Navbar/>
      <div className='flex flex-row'>
        <Sidebar/>
        <Register service={service} setCustomerId={setCustomerId}/>
        
        
       
      </div>
      
     </div>}/>

    


     <Route path="/uploadimg" element={<div>
      <Navbar/>
      <div className='flex flex-row '>
        <Sidebar/>
       <Uploadimage />
        
        
       
      </div>
      
     </div>}/>







     
    </Routes>

    
    
    
    
    </>
  )
}

export default App;
