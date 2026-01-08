// common ways nodejs
// const express = require('express');

// now the modular ways is more lightweight
import chalk from 'chalk';
import express from 'express';
import connectionDB from './config/db.js';
import userRouter from './router/user.js';
import postRouter from './router/post.js';
import cookieParser from 'cookie-parser';

const app = express();
const port = 9000;

app.use(express.json());
app.use(cookieParser())

// app.get('/api', (req, res) => {
//     res.send('asc rizeh moha');
// });

// app.post('/api/register-user', registerUser);
app.use('/api/user', userRouter);
app.use('/api/post', postRouter);

connectionDB();

app.listen(port, () => {
    console.log(`${chalk.yellow.bold(`you are listening on port ${port}`)}`);
});