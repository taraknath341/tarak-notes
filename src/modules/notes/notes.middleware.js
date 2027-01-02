import jwt from "jsonwebtoken";
import CRYPTO from "../../common/functions/crypto.js";

export const contentEncrypt = async (req, res, next) => {
   if (req.body?.content) {
      req.body.content = await CRYPTO.encrypt(process.env.CRYPTO_KEY, req.body.content);
   }
   next();
};

export const COOKIE_VALIDATION_MIDDLEWARE = (req, res, next) => {
   try {
      const { email } = jwt.verify(req.signedCookies.token, process.env.JWT_KEY);
      req.body.username = email;
      next();
   } catch (err) {
      res.redirect("/");
   }
};
