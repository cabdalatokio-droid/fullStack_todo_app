import jwt from "jsonwebtoken"
import { secret_key } from "../config/config.js"

export const authenticate = async (req, res, next) => {
  const token = req.cookies?.token
  if (!token) {
    return res.status(403).send({
      message: "access denied"
    })
  }
  try {
    const decode = jwt.verify(token, secret_key)
    req.user = decode
    return next()
  } catch (error) {
    return res.status(401).send({ message: "Invalid or expired token" })
  }
}
