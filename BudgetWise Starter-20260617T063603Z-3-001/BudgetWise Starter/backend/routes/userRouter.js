const express = require('express');
const usersController =require('../controllers/userstrl');
const isAuth =require('../middleware/isAuth');

const userRouter = express.Router();

userRouter.post('/register, usersController'.register);
userRouter.post('/login, usersController'.login);


userRouter.get('/profile',isAuth, usersController.profile);

userRouter.put('/change-password',isAuth,usersController.chageusers);
userRouter.put('/change-profile',isAuth,usersController.updateuserprofile);

module.exports = userRouter;