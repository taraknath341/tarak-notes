import * as v from "valibot";

export const CreateUserSchema = v.object({
   email: v.pipe(v.string(), v.email()),
   otp: v.pipe(v.string(), v.length(6)),
});

export const LoginAndSignupSchema = v.object({
   email: v.pipe(v.string(), v.email()),
   password: v.pipe(v.string(), v.minLength(8)),
});
