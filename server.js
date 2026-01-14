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
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "client", "add-employee.html"))
})

app.get("/update-department", (req,res)=>{
    res.sendFile(path.join(__dirname, "client", "update-department.html"))
})

app.get("/delete", (req,res)=>{
    res.sendFile(path.join(__dirname, "client", "delete.html"))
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

app.post("/api/add-employee", async (req,res)=>{
    const {name , department , age , salery} = req.body
    if(!name){
        return res.status(400).send("Error: name is required")
    }

    const employeeObject = {name , department , age , salery}
    try {
        await addEmployee(employeeObject)
        console.log("User added to DB.")
        res.send("Success!")
    } catch (error) {
        res.status(500).send("Something happend" + error.message)
    }
})

app.post("/api/update-department", async(req,res)=>{
    const {name, oldDepartment, newDepartment} = req.body
    try {
        let result = await Employee.findOneAndUpdate(
            {name: name, department: oldDepartment},
            {$set:{department: newDepartment}},
            {new: true}
        )
        if(result){
            res.send(`${result.name}'s department now been changed to ${result.department}`)
        }else{
            res.status(404).send("No such name found")
        }
    } catch (error) {
        res.status(500).send("Something happend" + error.message)
    }
})

app.delete("/api/delete", async(req,res)=>{
    const {age} = req.body
    if(!age){
        return res.status(400).send("Age is required")
    }
    try {
        const result = await Employee.deleteMany({age: {$gt: age}})

        if(result.deletedCount > 0){
            res.send(`${result.deletedCount} employees were deleted`)
        }else{
            res.status(404).send("No employees over that age")
        }
    } catch (error) {
        res.status(500).send("Something happend" + error.message)
    }
})

app.listen(PORT, ()=>{
    console.log(`Server is on: http://localhost:${PORT}`)    
})