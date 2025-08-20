import Category from "../models/category.model.js";
import Product from "../models/product.model.js";

// Category

export const category = async (req, res) => {
  try {
    const { name } = req.body;
    const item = await Category.create({ name });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: item,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Products

export const product = async (req, res) => {
  try {
    const { firstName, lastName, price, category } = req.body;
    const products = await Product.create({
      firstName,
      lastName,
      price,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Products created successfully",
      data: products,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Populate funsion

export const getProduct = async (req, res) => {
  const allProduct = await Product.findOne().populate("category", "name -_id");

  res.status(200).json({
    data: allProduct.name,
  });
};

// aggregate with match.....
export const getProductByMatch = async (req, res) => {
  try {
    const { firstName } = req.params;
    // Match
    const matchProduct = await Product.aggregate([
      {
        $match: { firstName: firstName },
      },
    ]);
    res.status(200).json({
      message: "Product retrive successfully",
      data: matchProduct,
    });
  } catch (error) {
    res.status(400).json({
      message: "Product retrive error",
      error: error.message,
    });
  }
};

// aggregate with group and onoo collection the data lookup kora........
export const groupProductbyCategory = async (req, res) => {
  try {
    const groupData = await Product.aggregate([
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "categoryInfo",
        },
      },
      { $unwind: "$categoryInfo" },
      {
        $project: {
          category: "$categoryInfo.name",
          price: 1,
        },
      },

      {
        $group: {
          _id: "$category",
          totalProducts: { $sum: 1 },
          totalPrice: { $sum: "$price" },
          avgPrice: { $avg: "$price" },
        },
      },
    ]);
    console.log(groupData);
    res.status(200).json({
      message: "Product Group Successfully",
      data: groupData,
    });
  } catch (error) {
    res.status(500).json({
      message: "Product Group Unsuccessfully",
      error: error.message,
    });
  }
};

//limit and sort....
export const getProductBysortandlimit = async (req, res) => {
  try {
    const { limit } = req.params;
    const ProductLimitandSort = await Product.aggregate([
      { $sort: { price: 1 } },
      { $limit: parseInt(limit) },
    ]);
    res.status(200).json({
      message: "Product Retrive successfully",
      Data: ProductLimitandSort,
    });
  } catch (error) {
    res.status(500).json({
      message: "Product Retrive Unsuccessfully",
      Error: error.message,
    });
  }
};
