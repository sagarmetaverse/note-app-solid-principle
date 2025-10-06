import { Note } from '../../domain/entities/Note';
import { NoteRepository } from '../../domain/repositories/NoteRepository';
import { CreateNoteDTO } from '../dtos/CreateNoteDTO';
import { AppError } from '../../shared/errors/AppError';
import { v4 as uuidv4 } from 'uuid';
// Business logic for creating a note

export class CreateNoteUseCase {
    constructor(private noteRepo: NoteRepository) {}

    async execute(dto: CreateNoteDTO) : Promise<Note>{
        if(!dto.title || dto.title.trim().length === 0) {
            throw new AppError("Title is required");
        }

        if(dto.title.length > 100){
            throw new AppError("Title cannot exceed 100 characters");
        }

        const note = new Note(uuidv4(), dto.title.trim(), dto.content ?? '');
        return this.noteRepo.create(note);
    }
}