const express = require('express');
const mongoose = require("mongoose");
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');
const userRouter = require('./routes/userRouter');
const transactionRouter = require('./routes/transactionRouter');


const app = express();

const dns = require("node:dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

mongoose.connect("mongodb+srv://neeraj:neeraj@budgetwise.1cphs27.mongodb.net/?appName=BUDGETwise/budgetwiseuser")
.then(() => console.log("DB connected"))
.catch((e) => console.log(e));

app.use(cors({origin:["http://localhost:5173"]}));
app.use(express.json());

app.use("/api/v1/users", userRouter);
app.use("/api/v1/transactions", transactionRouter);

app.use(errorHandler);

const port = 8000

app.listen(port,()=> {console.log('server running on http://localhost:port');
});

