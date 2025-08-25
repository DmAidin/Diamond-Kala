import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [100, "Product name can't be more than 100 characters"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price can't be negative"],
    },
    image: {
      type: String,
      required: [true, "Product image URL is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description can't be more than 500 characters"],
      default: "",
    },
  },
  {
    timestamps: true, // این باعث میشه createdAt و updatedAt خودکار ساخته بشن
  }
);

const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

export default Product;
