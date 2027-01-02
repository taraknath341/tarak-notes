import * as v from "valibot";
import connectDB from "../../common/functions/connectDB.js";
import CRYPTO from "../../common/functions/crypto.js";
import { CreateNoteSchema, DeleteNoteSchema, UpdateNoteSchema } from "./notes.schema.js";

// এই নামের Note এর title Database এ allready exist করে নাকি চেক করে
async function isNotepadTitleAllreadyExistChackerFromDatabase(username, title) {
   const db = await connectDB();
   const findData = await db.notepad.collection(username).findOne(
      { title },
      {
         projection: ["title"],
      },
   );
   return findData != null;
}

// main repo
export const createNoteRepo = async ({ username, body }) => {
   const db = await connectDB();
   const data = v.parse(CreateNoteSchema, body);
   if (await isNotepadTitleAllreadyExistChackerFromDatabase(username, data.title)) {
      throw new Error("Title Allready Exist");
   }
   await db.notepad.collection(username).insertOne(data);
};

export const readAllNoteRepo = async ({ username }) => {
   const db = await connectDB();
   let data = await db.notepad
      .collection(username)
      .find(
         {},
         {
            projection: ["title"],
         },
      )
      .toArray();
   data = data.map((iv) => {
      delete iv._id;
      return iv;
   });
   return data;
};

export const readANoteRepo = async ({ username, title }) => {
   const db = await connectDB();
   const data = await db.notepad.collection(username).findOne(
      { title },
      {
         projection: ["content"],
      },
   );
   delete data._id;
   data.content = await CRYPTO.decrypt(process.env.CRYPTO_KEY, data.content);
   return data;
};

export const updateNoteRepo = async ({ username, body }) => {
   const { title, content } = v.parse(UpdateNoteSchema, body);
   // Title Not Exist নাকি চেক করে
   if (!(await isNotepadTitleAllreadyExistChackerFromDatabase(username, title))) {
      console.log("Title Not Exist");
      throw new Error("Title Not Exist");
   }

   const db = await connectDB();
   await db.notepad.collection(username).updateOne(
      { title },
      {
         $set: { content },
      },
   );
};

export const deleteNoteRepo = async ({ username, body }) => {
   const data = v.parse(DeleteNoteSchema, body);
   // Title Not Exist নাকি চেক করে
   if (!(await isNotepadTitleAllreadyExistChackerFromDatabase(username, data.title))) {
      console.log("Title Not Exist");
      throw new Error("Title Not Exist");
   }

   const db = await connectDB();
   await db.notepad.collection(username).deleteOne(data);
};
