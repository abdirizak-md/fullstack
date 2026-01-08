import mongoose from "mongoose";
import validator from "validator";
import bcrypt from 'bcrypt';


const {Schema} = mongoose;

const userScheme = new Schema({
    username: {
        type: String,
        lowercase: true,
        unique: true,
        required: true
    },
    email: {
        type: String,
        lowercase: true,
        unique: true,
        required: true,
        validate: [validator.isEmail, 'Please enter a valid email']
    }, 
    
    password: {
        type: String,
        required: true,
        select: false,
        validate: [
            {
                validator: value => validator.isStrongPassword(value),
                message: "Password must contain one or more alphanumeric character and symbols"
            }
        ]
    }
}, {
    timestamps: true
});


userScheme.pre('save', async function(next) {
    if (!this.isModified("password")) {
        return next();
    }


    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(this.password, salt);

    next();
});


userScheme.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
}


const User = mongoose.model('User', userScheme);

export default User;