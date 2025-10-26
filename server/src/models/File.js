import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
    owner : {type :  mongoose.Schema.Types.ObjectId, ref : "User", index :  true},
    originalName : String,
    path  : String,
    size : Number,
    mimeType :String
}, {timestamps : true});

export default mongoose.model('File', fileSchema);