import { useState,useEffect } from "react";
import axios from "axios";

import { AiOutlineDelete } from "react-icons/ai";



export default function CustomerTable(){
     const [users, setUsers] = useState([]);
     const [msg,setMsg]=useState("")

 

    useEffect(()=>{
    
            axios.get("http://localhost:5000/customerdata")
                .then((res)=>{
                    console.log(res.data)
                   setUsers(res.data)
               }).catch((err)=>{
                 console.log(err)
               })
               
               
        
        
     

    },[])

    
   console.log(users)
   const deletefunc=(customer_id)=>{
    console.log(typeof(customer_id));
       axios.delete(`http://localhost:5000/delete/${customer_id}`)
       .then((res)=>{
          setMsg(res.data.message)
          setUsers(prev =>
        prev.filter(user => user.customer_id !== customer_id)
      );
         
         console.log(res.data.message)
       }).catch((err)=>{
         setMsg(err)
         console.log(err);
       })

 
   }
        
    
    return(
        <div className="p-5 bg-gray-200">
         
            
            
      <h2 className="text-xl font-bold mb-4">Customer List</h2>

      <table className="border-b  w-full bg-blue-200">
        <thead>
          <tr className="bg-pink-200 ">
            <th className="border-b p-2">CustomerID</th>
            <th className="border-b p-2">Name</th>
            <th className="border-b p-2">Email</th>
            <th className="border-b p-2">Number</th>
            <th className="border-b p-2">Address</th>
            <th className="border-b p-2">Service_name</th>
            <th className="border-b p-2">Advance</th>
            <th className="border-b p-2">Date</th>
            <th className="border-b p-2">Delete</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user,) => (
         <tr key={user.customer_id}>
          <td className="border-b p-2 ">{user.customer_id}</td>
              <td className="border-b p-2 ">{user.name}</td>
              <td className="border-b p-2 pl-3">{user.email}</td>
              
              <td className="border-b p-2 pl-3">{user.phonenumber}</td>
              <td className="border-b p-2 pl-3">{user.address}</td>
              <td className="border-b p-2 pl-3">{user.servicename}</td>
              <td className="border-b p-2 pl-3">{user.advance_payment}</td>
              <td className="border-b p-2 pl-3">{user.purchase_date}</td>
              <td className="border-b p-2  "><button type="button" onClick={()=>deletefunc(user.customer_id)}><span className="text-red-500"><AiOutlineDelete /></span></button></td>
            </tr>
          ))}
        </tbody>
      </table>
      

        
    </div>
        
    )
}