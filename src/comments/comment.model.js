import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    authorId: {
      type: String, // viene del token
      required: true,
    },
  },
  { 
    timestamps: true, 
    versionKey: false
  }
);

export default mongoose.model("Comment", commentSchema);
