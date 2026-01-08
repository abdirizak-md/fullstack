import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/config.js';

export const authenticate = (req, res, next) => {

    const token = req.cookies.token;
   
    // console.log("user_token", token);

    if(!token) return res.status(403).send('Access denied please login');

    try {
        const decode = jwt.verify(token, JWT_SECRET);

        console.log("decode", decode);

        next();
    } catch (error) {
        
    }
    
    
}