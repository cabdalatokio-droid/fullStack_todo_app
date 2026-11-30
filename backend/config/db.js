import mongoose from "mongoose"
import { dburl } from "./config.js"

  const dbConnected=async()=>{
try {
  await mongoose.connect(dburl);
  console.log("mongoDB connection successfull");
} catch (error) {
  console.log(`mongDB connection failed+${error.message}`);
  process.exit();
}
}

export default dbConnected