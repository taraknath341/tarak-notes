import { createNoteService, deleteNoteService, readNoteService, updateNoteService } from "./notes.service.js";

// post request
export const createNoteControll = async (req, res) => {
   await createNoteService(req.body);
   res.status(200).json({
      message: "Created",
   });
};

// patch request
export const readNoteControll = async (req, res) => {
   const data = await readNoteService(req.body);
   res.json(data);
};

// put request
export const updateNoteControll = async (req, res) => {
   await updateNoteService(req.body);
   res.status(200).json({
      message: "updated",
   });
};

// delete request
export const deleteNoteControll = async (req, res) => {
   await deleteNoteService(req.body);
   res.status(200).json({
      message: "Deleted",
   });
};
