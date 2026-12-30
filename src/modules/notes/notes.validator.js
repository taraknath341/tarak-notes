export const createNoteValidator = ({ title, content }) => {
   if (!title || !content) {
      throw new Error("title & content must be send");
   }
};

export const deleteNoteValidator = ({ title }) => {
   if (!title) {
      throw new Error("title must be send");
   }
};

export const updateNoteValidator = ({ title, content }) => {
   if (!title || !content) {
      throw new Error("title & content must be send");
   }
};
