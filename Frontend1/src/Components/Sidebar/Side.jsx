import { useState } from "react"
import { BsArrowRight } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import {Link} from 'react-router-dom'
import UploadImg from "../UploadImg/Uploadimg";


export default function Sidebar(){
    const [open,setSide]=useState(false)
    const [serviceopen,setService]=useState(false)
    const[amcopen,setAmc]=useState(false)
    
    


     

    return(
        <div className="border-1 h-100 w-100 m-1 bg-orange-200 ">
            <div className="flex flex-row bg-pink-200">
             
          
            <h1 className="text-black text-center h-10 mt-6 ml-13">Admin</h1>
            </div>
            <hr/>
          <div >
            
            <button type="button" className="ml-7 m-3  " onClick={()=>setSide(!open)}>
                Customer Management
            <span className="text-sm ml-3">▼</span>

            </button>
            {open &&( <div className=" absolute mt-2 w-60 rounded-md border bg-white shadow ml-4">
          <ul >
            <li className="px-4 py-2 hover:bg-green-100 cursor-pointer flex flex-row" onClick={()=>{setSide(!open)}}>
              <div className="mt-1 mr-2"><BsArrowRight /></div>
              <Link to="/add">
             		Add / Edit / Delete customers
                </Link>
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex flex-row" onClick={()=>setSide(!open)}>
                <div className="mt-1 mr-2"><CgProfile /></div>
                <Link to="/profile">
              	Customer profile & AMC history
                </Link>
            </li>
             <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex flex-row" onClick={()=>setSide(!open)}>
                <div className="mt-1 mr-2"><CgProfile /></div>
                <Link to="/customertable" >
              	Customer Table
                </Link>
            </li>
           
          </ul>
          
        </div>
       
    )}
     </div>   
    {/*service tab start sidebar*/}
      <div>
     <button type="button" className="ml-7 m-3  " onClick={()=>setService(!serviceopen)}>
                Services
            <span className="text-sm ml-3">▼</span>

            </button>
            {serviceopen &&( <div className=" absolute mt-2 w-60 rounded-md border bg-white shadow ml-4">
          <ul >
            <li className="px-4 py-2 hover:bg-green-100 cursor-pointer flex flex-row" onClick={()=>setService(!serviceopen)}>
              <div className="mt-1 mr-2"><BsArrowRight /></div>
              <Link to="/createservice">
             		create service
                </Link>
            </li>
            
           
          </ul>
          
        </div>
        )}
    </div>   
          {/*create amc tab codehere*/}
           <div>
     <button type="button" className="ml-7 m-3  " onClick={()=>setAmc(!amcopen)}>
                AMC
            <span className="text-sm ml-3">▼</span>

            </button>
            {amcopen &&( <div className=" absolute mt-2 w-60 rounded-md border bg-white shadow ml-4">
          <ul >
            <li className="px-4 py-2 hover:bg-green-100 cursor-pointer flex flex-row" onClick={()=>setAmc(!amcopen)}>
              <div className="mt-1 mr-2"><BsArrowRight /></div>
              <Link to="/createamc">
             		create amc
                </Link>
            </li>
            
           
          </ul>
          
        </div>
        )}
    </div> 
         








        </div>
    )
}
