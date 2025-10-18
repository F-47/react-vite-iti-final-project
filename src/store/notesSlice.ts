import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Priority = "Important" | "Normal" | "Delayed";

export interface Note {
  id: number;
  text: string;
  priority: Priority;
}

interface NotesState {
  notes: Note[];
}

const initialState: NotesState = {
  notes: [],
};

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: (state, action: PayloadAction<Omit<Note, "id">>) => {
      state.notes.push({ ...action.payload, id: Date.now() });
    },
    deleteNote: (state, action: PayloadAction<number>) => {
      state.notes = state.notes.filter((note) => note.id !== action.payload);
    },
    changePriority: (
      state,
      action: PayloadAction<{ id: number; priority: Priority }>
    ) => {
      state.notes = state.notes.map((note) =>
        note.id === action.payload.id
          ? { ...note, priority: action.payload.priority }
          : note
      );
    },
  },
});

export const { addNote, deleteNote, changePriority } = notesSlice.actions;
export default notesSlice.reducer;
