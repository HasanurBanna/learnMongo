import { model, Schema } from "mongoose";



const ProductSchema = new Schema(
  {
    firstName: String,
    lastName: String,
    price: Number,
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
    },
  },
  {
    timestamps: true,
  }
);

ProductSchema.virtual("name").get(function() {
    return `${this.firstName} ${this.lastName}`;
});

const Product = model("Product", ProductSchema);
export default Product;
