import connectDB from "../../common/functions/connectDB.js";

// Create User Repo
export const getOtpDocumentRepo = async ({ email }) => {
   const db = await connectDB();
   const find_data = await db.tarakprogram.collection("otp").findOne(
      { email },
      {
         projection: ["otp", "password"],
      },
   );
   return find_data;
};

export const createAccountRepo = async ({ email, password }) => {
   const db = await connectDB();
   await db.tarakprogram.collection("account").insertOne({ email, password });
};

export const deleteAccountRepo = async ({ email }) => {
   const db = await connectDB();
   await db.tarakprogram.collection("account").deleteOne({ email });
};

// login repo

export const getUserAccountPasswordRepo = async ({ email }) => {
   const db = await connectDB();
   const userAccountInfo = await db.tarakprogram.collection("account").findOne(
      { email },
      {
         projection: ["password"],
      },
   );
   return userAccountInfo;
};

// signup repo

export const deleteOtpDocumentRepo = async ({ email }) => {
   const db = await connectDB();
   await db.tarakprogram.collection("otp").deleteMany({ email });
};

export const createOtpDocumentRepo = async ({ email, otp, password, expiresAt }) => {
   const db = await connectDB();
   await db.tarakprogram.collection("otp").insertOne({ email, otp, password, expiresAt });
};
