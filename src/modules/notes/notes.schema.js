import { createNoteValidator, deleteNoteValidator, updateNoteValidator } from "./notes.validator.js";

export class createNoteSchema {
   constructor({ title, content }) {
      title = title.trim();
      createNoteValidator({ title, content });
      this.title = title;
      this.content = content;
   }
}

export class deleteNoteSchema {
   constructor({ title }) {
      title = title.trim();
      deleteNoteValidator({ title });
      this.title = title;
   }
}

export class updateNoteSchema {
   constructor({ title, content }) {
      title = title.trim();
      updateNoteValidator({ title, content });
      this.title = title;
      this.content = content;
   }
}
