import { model, Schema } from "mongoose";

const userschema = new Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },

  password: {
    type: String,
    required: true,
  },

  address: { type: String },
  gender: { type: String },
  zipCode: { type: Number },
  age: { type: Number },
},

{timestamps: true}

);

const User = model("User", userschema );

export default User;
