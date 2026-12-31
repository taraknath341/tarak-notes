import express from "express";
import jwt from "jsonwebtoken";
import { createNoteControll, readNoteControll, updateNoteControll, deleteNoteControll } from "./notes.controller.js";
import { COOKIE_VALIDATION_MIDDLEWARE } from "./notes.middleware.js";
import { contentEncrypt } from "./notes.middleware.js";

const notesRoute = express.Router();

notesRoute.use(express.json(), COOKIE_VALIDATION_MIDDLEWARE, contentEncrypt);

notesRoute.use((req, res, next) => {
   try {
      jwt.verify(req.signedCookies.token, process.env.JWT_KEY);
      next();
   } catch (err) {
      // res.redirect("//" + req.host);
      res.redirect("/");
   }
});

// CRUD
notesRoute
   .route("/")
   .post(createNoteControll)
   .patch(readNoteControll) // জাতে browser থেকে request send করা না যায় তাই GET এর বদলে PATCH use করেছি ।
   .put(updateNoteControll)
   .delete(deleteNoteControll);

notesRoute.use((err, req, res, next) => {
   res.status(400).json({
      error: err.message,
   });
});

export default notesRoute;
