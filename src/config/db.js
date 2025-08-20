import mongoose from "mongoose";


const ConnetDatabase = async (url) => {
    try {
        await mongoose.connect(url);
        console.log("Database connection successfull");
    } catch (error) {
        console.log("DataBase Connection Error:", error)
    }
};

export default ConnetDatabase;