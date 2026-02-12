import { useState,useEffect,useRef } from "react";
import axios from "axios";
import { FaRegArrowAltCircleDown } from "react-icons/fa";





export default function CustomerTable({serviceid,customerid}){
     const [users, setUsers] = useState([]);
     const[addamcopen,setAddAmc]=useState(false)
     console.log("customerid",customerid)
     console.log("serviceid",serviceid)
     
  

 
       // ✅ FETCH AMC LIST
  const fetchAMC = async () => {
    const res = await axios.get("http://localhost:5000/amc");
    setUsers(res.data);
  };

     
  
  const callfunc=async()=>{
             const res = await axios.post("http://localhost:5000/createamc", {
      customerid,
      serviceid
    });
    alert(res.data.message);
    fetchAMC();
  }

 
   

     

 

   

    console.log(users);
   
   const downloadPDF = () => {
  window.open(`http://localhost:5000/download-amc-pdf/`, "_blank",);
};
        


    
    return(
      <div>
       <button type="button" onClick={callfunc} className=" mt-12 w-60 bg-blue-600 text-white py-2 rounded">create amc</button>
       
      <>
    
      
      <div className="p-5">
                   
      <h2 className="text-xl font-bold mb-4">AMC List</h2>

      <table className="border w-full">
        <thead>
          <tr className="bg-pink-200">
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            
            <th className="border p-2">ServiceName</th>
            <th className="border p-2">AdvancePayment</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Download pdf</th>
          </tr>
        </thead>
        <tbody>
         
           {users.map((user, index) => (
            <tr key={user.id}>
            <td className="border p-2 ">{index + 1}</td>
            <td className="border p-2">{user.name}</td>
           
            <td className="border p-2">{user.servicename}</td>
            <td className="border p-2">{user.advancepayment}</td>
             <td className="border p-2">{user.amount}</td>
            <td className="border p-2"> {new Date(user.date).toISOString().slice(0, 10)}</td>
            <td className="border p-2 pl-12"><button onClick={()=>downloadPDF()}><FaRegArrowAltCircleDown /></button></td>
            </tr>
            ))}
        </tbody>
      </table>
      
     
            
        
    </div>
      
    
        </>
        </div>
    )
}