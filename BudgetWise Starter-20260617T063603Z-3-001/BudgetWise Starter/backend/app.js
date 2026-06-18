const express = require('express');
const errorHandler = require('./middleware/errorhandler');
const userRouter = require('./routes/userRouter');
const transactionRouter = require('./router/transactionRouter');

const app = express();
app.use("/api/v1/user", userRouter);
app.use("/api/v1/transactions", transactionRouter);

app.use(errorHandler);

app.listen(3000,()=> {console.log('server running on http://localhost:3000');
});

