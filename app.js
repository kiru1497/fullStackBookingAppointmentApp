const express = require("express"); 
const path = require("path");
const app = express(); 

app.set("view engine", "ejs");
app.set("views", "views");


const {sequelize, connectDb} = require("./utils/db"); 
require("./models/appointment");

const userRoutes = require("./routes/user"); 

app.use(express.json()); 

app.use(express.urlencoded({extended:false})); 

app.use(express.static(path.join(__dirname, "public")));

app.use(userRoutes); 

const startServer = async()=>{
    await connectDb(); 
    await sequelize.sync({ force: true });


    console.log("All models synced"); 

    app.listen(3000,()=>{
        console.log("Server is running.")
    })
}; 

startServer(); 