import { NextFunction, Request, Response } from 'express';
import { CreateNoteUseCase } from '../../application/use-cases/CreateNoteUseCase';
import { ListNotesUseCase } from '../../application/use-cases/ListNotesUseCase';

export class NoteController {
    constructor(
        private CreateNoteUseCase: CreateNoteUseCase,
        private ListNotesUseCase: ListNotesUseCase
    ) {}

    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const {title, content} = req.body;

            const note = await this.CreateNoteUseCase.execute({title, content});
            return res.status(201).json(note);
        } catch (error) {
            next(error);
        }
    }

    async list(req: Request, res: Response, next: NextFunction) {
        try {
            const notes = await this.ListNotesUseCase.execute();
            return res.status(200).json(notes);
        }catch (error) {
            next(error);
        }
    }
}