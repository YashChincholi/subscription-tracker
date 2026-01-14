import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minLength: 2,
      maxLength: 30,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowerCase: true,
      minLength: 5,
      maxLength: 255,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid Email "],
    },
    password: {
      type: String,
      minLength: 6,
      required: [true, "Password is required"],
    },
  },
  { timestamps: true }
);

const User = new mongoose.model("User", userSchema);

export default User;
