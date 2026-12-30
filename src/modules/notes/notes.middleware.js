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
      const data = jwt.verify(req.signedCookies.token, process.env.JWT_KEY);
      const username = data?.countryCode + data?.whatsappNumber;
      req.body.username = username;
   } catch (err) {
      res.redirect("/");
   }
   next();
};
