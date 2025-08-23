import User from "../models/user.model.js";

export const creatUser = async (req, res) => {
  try {
    const { name, email, password, address, gender, zipCode, age } = req.body;
    const user = await User.create({
      name,
      email,
      password,
      address,
      gender,
      zipCode,
      age,
    });

    await user.save();
    res.status(200).json({
      message: "User Creat sucessfully",
      user,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Read Data

export const readUser = async (req, res) => {
  try {
    const users = await User.find();

    if (!users || users.length === 0) {
      res.status(400).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User Read successfully", users });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Read Data with ID

export const readUserId = async (req, res) => {
  try {
    const { id } = req.params;
    const users = await User.findById(id);

    if (!users) {
      res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User Read successfully", users });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// User Data update wih patch

export const userInfoUpdat = async (req, res) => {
  try {
    const { name, address, age } = req.body;
    const { id } = req.params;

    const updateUser = await User.findByIdAndUpdate(
      id,
      {
        name,
        address,
        age,
      },
      {
        new: true,
        runValidators: true,
      }
    );
    res.json({ message: "User Update Successfully", updateUser });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// User Dta Delete

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const removeUser = await User.findByIdAndDelete(id);
  if (!removeUser) {
    res.status(404).json({ message: "User not found" });
  }
  res.status(200).json({ message: "User Delete Successfully" });
};

// Use index..........
export const findUser = async(req, res) => {
  try {
    const {email} = req.query;
    const result = await User.find({email}).explain("executionStats");
    res.status(200).json({
      message: "Email search Explain result",
      stats: result.executionStats,
    })
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      Error: error.message,
    })
  }
}