import textToHash from "../../common/functions/hash.js";
import {
   getOtpDocumentRepo,
   createAccountRepo,
   deleteAccountRepo,
   deleteOtpDocumentRepo,
   getUserAccountPasswordRepo,
   createOtpDocumentRepo,
} from "./auth.repo.js";
import otpCreate from "../../common/functions/create-otp.js";
import sendEmail from "../../common/functions/send-email.js";

export const loginService = async ({ email, password }) => {
   const userAccountInfo = await getUserAccountPasswordRepo({ email });
   if ((await textToHash(password)) !== userAccountInfo?.password) {
      throw {
         status: 401,
         message: "Auth Faild",
      };
   }
};

export const createUserService = async ({ email, otp }) => {
   const find_data = await getOtpDocumentRepo({ email });
   if ((await textToHash(otp)) !== find_data?.otp) {
      throw {
         status: 401,
         message: "Auth Faild",
      };
   }
   await deleteOtpDocumentRepo({ email });
   await deleteAccountRepo({ email });
   await createAccountRepo({
      email,
      password: find_data.password,
   });
};

export const signupService = async ({ email, password }) => {
   const otp = otpCreate();
   const isOk = await sendEmail(email, otp);
   if (!isOk) {
      throw {
         status: 500,
         message: "Server Error",
      };
   }
   await deleteOtpDocumentRepo({ email });
   await createOtpDocumentRepo({
      email,
      otp: await textToHash(otp),
      password: await textToHash(password),
      expiresAt: new Date(Date.now() + 2 * 60 * 1000), // 2 min
   });
};
