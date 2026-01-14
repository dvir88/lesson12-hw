const express = require("express")
const app = express()
const path = require("path")
const db = require("mongoose")
const PORT = 4000


db.connect("mongodb+srv://dvir4500:12345@cluster0.h1ag0dp.mongodb.net/").then(()=>{
    console.log("DB connected!")
}).catch((err)=>{
    console.log("Error connecting!", err)
})


app.use(express.json())
app.use(express.static("client"))

//Get requests

app.get("/sign-in", (req,res)=>{
    res.sendFile(path.join(__dirname, "client", "sign-in.html"))
})

const employeeSchema = new db.Schema({
    name:String,
    department:String,
    age:Number,
    salery:Number
})


const Employee = db.model("Employee",employeeSchema)

async function addEmployee(user){
    const employee = new Employee({
        name: user.name,
        department: user.department,
        age: user.age,
        salery: user.salery
    })
   await employee.save()
}