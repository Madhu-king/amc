import { useState } from "react";
import { useNavigate} from 'react-router-dom'
import axios from "axios"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg,setMsg]=useState("")
  
  const navigate=useNavigate()

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      const response=await axios.post("http://localhost:5000/login",{email,password})
           console.log(response.data)
           const {Email}=response.data
           //const {email}=response.data[0]//
           
           
           //console.log(Email)//
           if(Email===email){
            
              alert("login successfully");
              
               navigate("/dashboard");
           }
    }catch(err){
      console.log(err)
      if (err.response?.status === 401) {
      setMsg("Invalid credentials");
    } else {
      setMsg("Server error. Try again later.");
    }
      
      
    }
   
   
   
    //alert("login successfully")
    //navigate("/",{state:{email,password}})

  };

  return (
    
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>

          {/* Forgot password */}
          <div className="text-right">
            <a href="#" className="text-sm text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        {/* Register */}
        <p className="mt-4 text-center text-sm text-gray-600">
          Don’t have an account?
          <a href="/register" className="ml-1 text-blue-600 hover:underline">
            Create User
          </a>
        </p>
        <p className="text-red-600 text-center">{msg}</p>
      </div>
      
    </div>
    
  );
}
