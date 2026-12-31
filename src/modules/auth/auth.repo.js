import connectDB from "../../common/functions/connectDB.js";

// Create User Repo
export const getOtpDocumentRepo = async ({ whatsappNumber, countryCode }) => {
   const db = await connectDB();
   const find_data = await db.tarakprogram.collection("otp").findOne(
      {
         whatsappNumber,
         countryCode,
      },
      {
         projection: ["otp", "password"],
      },
   );
   return find_data;
};

export const createAccountRepo = async ({ countryCode, whatsappNumber, password }) => {
   const db = await connectDB();
   await db.tarakprogram.collection("account").insertOne({
      countryCode,
      whatsappNumber,
      password,
   });
};

export const deleteAccountRepo = async ({ countryCode, whatsappNumber }) => {
   const db = await connectDB();
   await db.tarakprogram.collection("account").deleteOne({
      countryCode,
      whatsappNumber,
   });
};

// login repo

export const getUserAccountPasswordRepo = async ({ whatsappNumber, countryCode }) => {
   const db = await connectDB();
   const userAccountInfo = await db.tarakprogram.collection("account").findOne(
      {
         whatsappNumber,
         countryCode,
      },
      {
         projection: ["password"],
      },
   );
   return userAccountInfo;
};

// signup repo

export const deleteOtpDocumentRepo = async ({ whatsappNumber, countryCode }) => {
   const db = await connectDB();
   await db.tarakprogram.collection("otp").deleteMany({
      whatsappNumber,
      countryCode,
   });
};

export const createOtpDocumentRepo = async ({ whatsappNumber, countryCode, otp, password, expiresAt }) => {
   const db = await connectDB();
   await db.tarakprogram.collection("otp").insertOne({
      whatsappNumber,
      countryCode,
      otp,
      password,
      expiresAt,
   });
};
