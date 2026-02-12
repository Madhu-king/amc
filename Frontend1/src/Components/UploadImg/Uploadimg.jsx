import axios from "axios";
import { useState,useEffect } from "react";

export default function ImageUpload() {
  const [imageName, setImageName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagestore,setImages]=useState([])
  const checking=imagestore.length;
  const [display,setDisplay]=useState(false)
 
  

  const displayimage=()=>{
    

    return(
    <div className="mt-8 grid grid-cols-2 gap-4">
        
        {imagestore.map((img) => (
            <div key={img.id} className=" p-2 ">
           
            <img
                src={`http://localhost:5000/${img.image_url}`}
                alt={img.image_name}
                className=" rounded-full object-cover h-100 w-100 ml-30"
                 />
                  <h1 className="text-4xl text-blue-600 ml-70">{img.image_name}</h1>
            </div>
        ))}
        </div>
    )

  }

 const fetchImages = () => {
  axios.get("http://localhost:5000/images")
    .then(res => setImages(res.data))
    .catch(err => console.error(err));
};

useEffect(() => {
  fetchImages();
}, []);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image_name", imageName);
    formData.append("image", imageFile); // MUST match upload.single("image")

    try {
      await axios.post("http://localhost:5000/uploadimage", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Image Uploaded Successfully!");
      setDisplay(true)
       fetchImages();

      setImageName("");
      setImageFile(null);
    } catch (error) {
      console.error(error);
      alert("Error uploading image");
    }
   
  };


  return (
    <div className="min-h-screen flex items-center justify-center">
        {display?(
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Upload Image
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={imageName}
            onChange={(e) => setImageName(e.target.value)}
            placeholder="Enter image name"
            required
            className="w-full px-4 py-2 border rounded-lg"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            required
            className="w-full"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            Upload Image
          </button>
        </form>
      </div>):(
        <div>
      {displayimage()}
      </div>
      )}
    </div>
  );
}
