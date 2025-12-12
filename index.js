const express = require("express");
const userRouter=require('./routes/user');
const { connectMongoDb } = require("./connection");


const app = express();
const PORT = 8000;
const {logReqRes} = require('./middlewares')

//Connection
connectMongoDb("mongodb://127.0.0.1:27017/youtube-app-1")



//Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"))

//routes
app.use("/api/users",userRouter)

app.listen(PORT, () => {
  console.log(`Server started at Port ${PORT}`);
});
