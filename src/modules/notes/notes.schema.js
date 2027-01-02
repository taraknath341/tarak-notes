import * as v from "valibot";

export const CreateNoteSchema = v.object({
   title: v.pipe(v.string(), v.trim()),
   content: v.string(),
});

export const UpdateNoteSchema = CreateNoteSchema;

export const DeleteNoteSchema = v.object({
   title: v.pipe(v.string(), v.trim()),
});
