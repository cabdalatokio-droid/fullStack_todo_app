import dotenv from "dotenv";
dotenv.config();

export const dburl=process.env.MONGODB_URI;
export const port=Number(process.env.PORT);
export const secret_key=process.env.SECRET_KEY_JWT