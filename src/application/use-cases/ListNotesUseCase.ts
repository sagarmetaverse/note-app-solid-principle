import { Note } from "../../domain/entities/Note";
import { NoteRepository } from "../../domain/repositories/NoteRepository";
import { AppError } from "../../shared/errors/AppError";

export class ListNotesUseCase {
    constructor(private noteRepo: NoteRepository) {}

    async execute() : Promise<Note[]> {
        if(this.noteRepo.list === undefined) {
            throw new AppError("List method not implemented in repository");
        }

        return this.noteRepo.list();
    }
}