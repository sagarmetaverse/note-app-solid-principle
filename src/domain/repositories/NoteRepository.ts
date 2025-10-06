// Repository interface only — an abstraction, not the implementation.

import { Note } from "../entities/Note";

export interface NoteRepository {
    create(note: Note) : Promise<Note>;
    list() : Promise<Note[]>;
}