import { Note } from "../../domain/entities/Note";
import { NoteRepository } from "../../domain/repositories/NoteRepository";

export class InMemoryNoteRepository implements NoteRepository {
    // In-memory storage for notes
    private notes: Note[] = [];

    async create(note: Note): Promise<Note> {
        this.notes.push(note);
        return note;
    }

    async list() : Promise<Note[]> {
        return [...this.notes]
    }
}