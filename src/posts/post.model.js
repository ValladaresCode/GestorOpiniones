import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    authorId: {
      type: String
    },
  },
  { 
    timestamps: true, 
    versionKey: false 
  }
);

export default mongoose.model("Post", postSchema);
