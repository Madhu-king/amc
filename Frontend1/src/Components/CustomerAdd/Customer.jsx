import { useState } from "react";
import { VscAdd } from "react-icons/vsc";
import Register from "../RegisterPage/Register";
import { Link } from "react-router-dom";

const constrains = {
  a: "add",

};

export default function Customer({getservicedata}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  
  console.log(getservicedata)


  // called AFTER successful registration
  // const handleSuccess = () => {
  //   alert("Customer added successfully");
  //   setActive("");
  //   setOpen(false);
  // };

  /*const customerdisplay = () => {
    if (active === constrains.a) {
      // return <Register onSuccess={handleSuccess} />;
      return <Register getservicedata={getservicedata} />
    }
    
    return null;
  };*/

  return (
    <div className="border p-4 m-2">
      
      <div className="relative inline-block ">
        {/* Button */}
        <button
          onClick={() => setOpen(!open)}
          className=" rounded-md border px-4 py-2 bg-green-500 text-white flex items-center gap-2"
        >
          <VscAdd />
          Add Customer
        </button>

        {/* Dropdown */}
        {open && (
          <div className="absolute mt-2 w-40 rounded-md border bg-white shadow">
            <ul>
              <Link to="/add/customerform">
              <li
                className="px-4 py-2 hover:bg-pink-100 cursor-pointer"
                onClick={() => {
                  setActive("add");
                  setOpen(false);
                }}
              >
                ADD
              </li>
              </Link>

              {/*<li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  setActive("edit");
                  setOpen(false);
                }}
              >
                EDIT
              </li>

              <li
                className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                onClick={() => {
                  setActive("delete");
                  setOpen(false);
                }}
              >
                DELETE
              </li>
                */}
            </ul>
          </div>
        )}
      </div>

      {/* Render section */}
     {/* <div className="mt-6">{customerdisplay()}</div>*/}
    </div>
  );
}
