import mongoose from "mongoose";


const postSchema = new mongoose.Schema({
     image:String,
     caption:String,
});


const PostModel = mongoose.model('Post', postSchema);

export default PostModel;