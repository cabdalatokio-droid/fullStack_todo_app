
import session from "express-session";
import MongoStore from "connect-mongo";

import { dburl, secret_key } from "./config.js";
const sessionMiddleware = session({
  name: "todo.sid",

  secret:secret_key,

  resave: false,
  saveUninitialized: false,

  store: MongoStore.create({
    mongoUrl: dburl,
    collectionName: "sessions",
    ttl: 7 * 24 * 60 * 60,
  }),

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
});

export default sessionMiddleware;
