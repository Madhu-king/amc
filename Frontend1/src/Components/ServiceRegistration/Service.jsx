import { useState } from "react";
//import { Link } from "react-router-dom";//

export default function ServiceRegistration({setService}) {
  const [formData, setFormData] = useState({
    serviceid:"",
    name: "",
    service: "",
    amount: ""
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  
 

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log(formData);
   // console.log(serviceformdata);//
    try {
      const res = await fetch("http://localhost:5000/service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      //console.log(res.data)//

     // if (!res.ok) throw new Error("Server error");//

     // setSuccess(true);//
     // setServiceFormdata(formData);//
    // setServiceFormdata(formData)//
    setService(formData)
    alert("Registration Successful ✅");
      
        
    
    } catch (err) {
      console.error(err);
    }
    
  };
  //console.log(formData)//

  return (
    
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Service Registration Form</h2>

      <form onSubmit={handleSubmit}>
        {/* ID */}
        
        <label className="block mb-1">serviceid</label>
        <input
          type="text"
          name="serviceid"
          value={formData.serviceid}
          onChange={handleChange}
          className="w-full border p-2 mb-3"
          required
        />

        {/* Name */}
        <label className="block mb-1">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-2 mb-3"
          required
        />

        {/* Service Dropdown */}
        <label className="block mb-1">Service</label>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full border p-2 mb-3"
          required
        >
          <option value="">Select Service</option>
          <option value="Web Development">Web Development</option>
          <option value="App Development">App Development</option>
          <option value="SEO">SEO</option>
          <option value="Digital Marketing">Digital Marketing</option>
        </select>

        {/* Amount */}
        <label className="block mb-1">Amount</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          className="w-full border p-2 mb-4"
          required
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Register
        </button>
      </form>
    </div>
    
  );
}
