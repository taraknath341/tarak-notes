import express from "express";
import cookieParser from "cookie-parser";
import auth from "./modules/auth/auth.route.js";
import notesRoute from "./modules/notes/notes.route.js";
import isUserAllreadyLogin from "./common/middleware/isUserAllreadyLogin.js";
import errorHandle from "./common/middleware/error-handle.js";
import error404 from "./common/middleware/404-error.js";
import connectDB from "./common/functions/connectDB.js";

const app = express();

app.use(cookieParser(process.env.COOKIE_SIGN_KEY));

app.use("/notepad/api", notesRoute);

app.all("/", isUserAllreadyLogin);

app.use("/auth", auth);

app.use(express.static("public"), error404, errorHandle);

connectDB().then(() =>
   app.listen(process.env.PORT, () => {
      console.log(`Server is listen on port ${process.env.PORT}`);
   }),
);
