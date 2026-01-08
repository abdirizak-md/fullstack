import mongoose from "mongoose";

const {Schema} = mongoose;

const postScheme = new Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true,
        validate: [value => value.length < 500, 'Content should be up to 500 characters long!']
    },
    image: {
        type: String,
        default: null
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

const Post = mongoose.model('Post', postScheme);

export default Post;