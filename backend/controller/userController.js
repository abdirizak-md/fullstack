import jwt from 'jsonwebtoken';
import User from '../models/User.js'
import {JWT_SECRET} from '../config/config.js'


export const registerUser = async (req, res) => {
    try {
        // const username = req.body.username;
        // const email = req.body.email;
        // const password = req.body.password;

        const {username, email, password} =  req.body; 


        // console.log("Registered successfully");
        
        // console.log("username: " + username);
        // console.log("email: " + email);
        // console.log("password: " + password);

        const isUserExists = await User.findOne({
            $or: [
                {email: email.toLowerCase()},
                {username: username.toLowerCase()}
            ]
        });

        if (isUserExists) {
            return res.status(400).json('email or username already exit!');
        }

        const userInfo = new User({
            username: username,
            email: email,
            password: password
        });


        await userInfo.save();

        userInfo.password = undefined

        return res.status(201).json(userInfo);
        
        
    } catch (error) {
        console.log(`Error at registerUser`, error.message);
        res.json('something went wrong!! '+ error.message);
        
    }
}

export const loginUser = async (req, res) => {
    try {

        const {email, password} = req.body;

        if (!email || !password) {
          return res.status(400).json({ message: "Email and password are required" });
        }

        const isUserExists = await User.findOne({email: email.toLowerCase()}).select("+password");

        if (!isUserExists) {
            return res.status(400).json("Email or Password is incorrect");
        }


        // password checking 
        const isPasswordCorrect = await isUserExists.comparePassword(password);

        if (!isPasswordCorrect) {
            return res.status(400).json("Email or Password is incorrect");
        }

        // generate a token

        const expiresIn = 7 * 24 * 60 * 60;  // equals 7days        

        const token  = jwt.sign({_id: isUserExists._id}, JWT_SECRET, {expiresIn});

        res.cookie('token', token, {
            httpOnly: true,
            secret: false,
            maxAge: expiresIn * 1000
        });

        isUserExists.password = undefined;

        res.status(200).json({...isUserExists.toJSON(), expiresIn});
        
    } catch (error) {
        console.log("Error at login user", error);
        res.status(400).json(error.message);
        
    }
}