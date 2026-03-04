import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conect = await mongoose.connect(process.env.MONGO_URI)
    console.log(`MongoDB Connected: ${conect.connection.host}`)
  }
  catch (error) {
    console.log(error)
  }
}

export default connectDB