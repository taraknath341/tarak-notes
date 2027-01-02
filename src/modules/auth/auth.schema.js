import * as v from "valibot";

export const CreateUserSchema = v.object({
   whatsappNumber: v.pipe(v.string()),
   countryCode: v.pipe(v.string()),
   otp: v.pipe(v.string(), v.length(6)),
});

export const LoginAndSignupSchema = v.object({
   whatsappNumber: v.pipe(v.string()),
   countryCode: v.pipe(v.string()),
   password: v.pipe(v.string(), v.minLength(8)),
});
