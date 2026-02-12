import { useState } from "react";

export default function Register({service,setCustomerId}) {
  const [customerid,setCustomerid]=useState("")
  const [name,setName]=useState("")
  const [phonenumber,setPhonenumber]=useState("")
  const [email,setEmail]=useState("")
  const [address,setAddress]=useState("")
  const [servicename,setservicename]=useState()
  
  const [advance_payment,setAdvancePayment]=useState("")
 const [purchase_date,setPurchaseDate]=useState("")

  

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  //const productsList = ["Laptop", "Mobile", "Headphones", "Camera"];//
  //const servicelist=getservicedata.service

 const formData={
  customerid:customerid,
  name:name,
  phonenumber:phonenumber,
  email:email,
  address:address,
  advance_payment:advance_payment,
  purchase_date:purchase_date,
  servicename:servicename,
 }

  const validate = () => {
    let newErrors = {};

    if (!name || name.length < 3)
      newErrors.name = "Name must be at least 3 characters";

    if (!/^[0-9]{10}$/.test(phonenumber))
      newErrors.phonenumber = "Enter valid 10-digit number";

    if (!/^\S+@\S+\.\S+$/.test(email))
      newErrors.email = "Enter valid email";

    if (!address)
      newErrors.address = "Address is required";

    {/*if (!formData.products)
      newErrors.products = "Select a product";*/}

    if (advance_payment && advance_payment <= 0)
      newErrors.advance_payment = "Advance must be positive";

    if (!purchase_date)
      newErrors.purchase_date = "Date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
   // console.log(formData);//
  

    if (!validate()) return;

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      console.log(res.data)

      if (!res.ok) throw new Error("Server error");

      setSuccess(true);
      
        
    
    } catch (err) {
      console.error(err);
    }
  };

  //console.log("customer registerform:",serviceid)//
 
 console.log(service)
  return (
    <div className="min-h-screen flex items-center justify-center ml-60 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white-400 p-6 rounded-xl shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-semibold text-center">Order Form</h2>
        
        <select name="customerid" value={customerid} onChange={(e)=>{ const value=e.target.value; setCustomerid(value),setCustomerId(value)}} className="w-full border p-2 rounded">
          <option value="">customer id</option>
           <option >{service.serviceid}</option>
           </select>


        <input name="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="w-full border p-2 rounded" />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <input name="phonenumber" value={phonenumber} onChange={(e)=>setPhonenumber(e.target.value)} placeholder="Phone Number" className="w-full border p-2 rounded" />
        {errors.phonenumber && <p className="text-red-500 text-sm">{errors.phonenumber}</p>}

        <input name="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full border p-2 rounded" />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <textarea name="address" value={address} onChange={(e)=>setAddress(e.target.value)} placeholder="Address" className="w-full border p-2 rounded" />
        {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}

        <select name="products" value={servicename} onChange={(e)=>setservicename(e.target.value)} className="w-full border p-2 rounded">
          <option value="">services</option>
           <option>{service.service}</option>

         
        </select>
          
           {/* <input
              type="text"
              name="id"
              placeholder="Ex: C#0123"
              value={serviceid}
              onChange={handlechange}
              className="w-full border p-2 mb-3"
              pattern="[A-Za-z0-9#@_-]+"
              title="ID can contain letters, numbers, and symbols (# @ _ -)"
              required
            />*/}
            
        {errors.products && <p className="text-red-500 text-sm">{errors.products}</p>}

        <input type="number" name="advance_payment" value={advance_payment} onChange={(e)=>setAdvancePayment(e.target.value)} placeholder="Advance (optional)" className="w-full border p-2 rounded" />

        <input type="date" name="purchase_date" value={purchase_date} onChange={(e)=>setPurchaseDate(e.target.value)} className="w-full border p-2 rounded" />
        {errors.purchase_date && <p className="text-red-500 text-sm">{errors.purchase_date}</p>}

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Submit
        </button>
      </form>

      {success && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded text-center">
            <h3 className="text-green-600 font-semibold">Submitted Successfully!</h3>
            <button onClick={() => setSuccess(false)} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
              OK
            </button>
          </div>
        </div>

      )}
      
    </div>
  );
}
