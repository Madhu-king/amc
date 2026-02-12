const express = require("express");
const cors=require("cors");
const mysql = require("mysql2");

const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const app = express();
app.use(cors());
app.use(express.json());
// ✅ ADD THIS HERE
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "madhu@2001",
  database: "amcdb"
});


app.listen(5000,()=>{
    console.log(`server is running http://localhost:5000`);
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
    return;
  }
  console.log("MySQL connected successfully");
});


//customer register //

app.post("/register", (req, res) => {
  const {
    customerid,
    name,
    phonenumber,
    address,
    email,
    servicename,
    advance_payment,
    purchase_date
  } = req.body;

  console.log(req.body);

  const sql = `
    INSERT INTO customer 
    (customer_id,name, phonenumber, address, email, servicename, advance_payment, purchase_date)
    VALUES (?,?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [customerid,name, phonenumber, address, email, servicename, advance_payment, purchase_date],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }
      res.status(201).json({
        message: "Customer registered successfully",
        data: result
      });
      console.log(res.data)
    }
  );
});


//cusomer login data get from db//
app.post('/login',(req,res)=>{
    
    const {email,password}=req.body
    const sql = "SELECT * FROM logintable WHERE Email = ? AND Password = ?";
    db.query(sql,[email,password],(err,result)=>{
        if(err){
            return res.status(500).json(err)
        }if(result.length===0){
           return res.status(401).json({message:"invalid credentials"})
        }
        else{
          //console.log(result.data[0]);//
            return res.json(result[0])
        }
    })

})



//getting customer data //
app.get("/customerdata",(req,res)=>{
     const sql="SELECT * FROM customer"
     db.query(sql,(err,result)=>{
        if(err){
            return res.send(err);
        }
        return res.send(result)
         //console.log(result);
     })
})



//delete customer data//
app.delete("/delete/:customer_id", (req, res) => {
  const customer_id = req.params.customer_id;

  //console.log("DELETE ID:", customer_id);//

  const sql = "DELETE FROM customer WHERE customer_id = ?";
  db.query(sql, [customer_id], (err, result) => {
    if (err) {
      console.error("DELETE ERROR:", err);
      return res.status(500).json(err);
    }

    //console.log("AFFECTED ROWS:", result.affectedRows);//

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "Customer not found in database" });
    }

    return res.json({ message: "User deleted successfully" });
  });
});



//service form data inserted//
app.post("/service",(req,res)=>{
  
 // console.log("reqbody:",req.body)//
  const{serviceid,name,service,amount}=req.body
  const sql=`
    INSERT INTO service 
    ( serviceid,name, service,amount)
    VALUES ( ?,?, ?, ?)
  `;
   db.query(sql,[serviceid,name,service,amount],(err,result)=>{
     if(err){
       return res.status(500).json(err)
     }
     return res.json(result);
   })
})



//create amc data//
app.post("/createamc",(req,res)=>{
  
  
  const {customerid,serviceid}=req.body
  
  const sql=` INSERT INTO createamc (name,servicename,advancepayment,amount,date)
   
  SELECT c.name,c.servicename,c.advance_payment,s.amount,c.purchase_date FROM customer AS c INNER JOIN service AS s  ON c.servicename = s.service
    WHERE c.customer_id = ?
      AND s.serviceid = ?
      ;`;
  db.query(sql,[customerid,serviceid],(err,result)=>{
    if(err){
      return res.status(500).json(err)
    }
    console.log(result)
    res.json({
      message: result.affectedRows === 0
        ? "AMC already exists"
        : "AMC created successfully"
    });
  })



})

// ✅ FETCH AMC LIST
app.get("/amc", (req, res) => {
  db.query("SELECT * FROM createamc", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});




//pdf downlaod //




app.get("/download-amc-pdf", (req, res) => {
  
  const sql = `
    SELECT 
      customer.customer_id,
      customer.name,
      customer.phonenumber,
      customer.email,
      customer.servicename,
      service.amount,
      customer.advance_payment,
      customer.purchase_date
    FROM customer
    INNER JOIN service
    ON customer.servicename = service.service 
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);

    const doc = new PDFDocument({ margin: 30, size: "A4" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=amc_list.pdf"
    );

    doc.pipe(res);

    // Title
    doc.fontSize(18).text("AMC LIST", { align: "center" });
    doc.moveDown();

    // Table Header
    doc.fontSize(12).text(
      "ID   Name   Service   Amount   Advance   Date"
    );
    doc.moveDown(0.5);

    // Data rows
    results.forEach((row) => {
      doc.text(
        `${row.customer_id}   ${row.name}   ${row.servicename}   ${row.amount}   ${row.advance_payment}   ${row.purchase_date}`
      );
    });

    doc.end();
  });
});




// uploadimage in table //

// ---------------- MULTER CONFIG ----------------

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // uploads folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// ---------------- IMAGE UPLOAD ROUTE ----------------

app.post("/uploadimage", upload.single("image"), (req, res) => {

  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const image_name = req.body.image_name;

  // ✅ SAVE FULL PATH
  const image_url = "uploads/" + req.file.filename;

  const sql = "INSERT INTO images (image_name, image_url) VALUES (?, ?)";

  db.query(sql, [image_name, image_url], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Image uploaded successfully" });
  });
});

// getting images fromimagetable//
app.get("/images", (req, res) => {
  const sql = "SELECT * FROM images";
  
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});
