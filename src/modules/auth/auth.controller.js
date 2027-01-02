import jwt from "jsonwebtoken";
import * as v from "valibot";
import { CreateUserSchema, LoginAndSignupSchema } from "./auth.schema.js";
import { loginService, signupService, createUserService } from "./auth.service.js";

export const loginControll = async (req, res) => {
   const { whatsappNumber, countryCode, password } = v.parse(LoginAndSignupSchema, req.body);
   await loginService({ whatsappNumber, countryCode, password });
   const token = jwt.sign({ whatsappNumber, countryCode }, process.env.JWT_KEY, {
      expiresIn: "90d", // 90 days
   });

   res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      signed: true,
      maxAge: 1000 * 60 * 60 * 24 * 90, // 90 days
   });
   res.redirect("/");
};

export const signupControll = async (req, res) => {
   const { whatsappNumber, countryCode, password } = v.parse(LoginAndSignupSchema, req.body);
   await signupService({ whatsappNumber, countryCode, password });
   res.redirect(`/otp.html?whatsappNumber=${whatsappNumber}&countryCode=${countryCode}`);
};

export const createUserControll = async (req, res) => {
   const { whatsappNumber, countryCode, otp } = v.parse(CreateUserSchema, req.body);
   await createUserService({ whatsappNumber, countryCode, otp });
   const token = jwt.sign({ whatsappNumber, countryCode }, process.env.JWT_KEY, {
      expiresIn: "90d", // 90 days
   });

   res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      signed: true,
      maxAge: 1000 * 60 * 60 * 24 * 90, // 90 days
   });
   res.redirect("/");
};
