import express, { NextFunction, Request, Response } from "express";
import { InMemoryNoteRepository } from "../db/InMemoryNoteRepository";
import { CreateNoteUseCase } from "../../application/use-cases/CreateNoteUseCase";
import { ListNotesUseCase } from "../../application/use-cases/ListNotesUseCase";
import { NoteController } from "../../presentation/controllers/NoteController";
import { AppError } from "../../shared/errors/AppError";

const app = express();
app.use(express.json());

// DI
const repo = new InMemoryNoteRepository();
const createNoteUseCase = new CreateNoteUseCase(repo);
const listNotesUseCase = new ListNotesUseCase(repo);
const noteController = new NoteController(createNoteUseCase, listNotesUseCase);

// routes
app.post("/notes", (req, res, next) => noteController.create(req, res, next));
app.get("/notes", (req, res, next) => noteController.list(req, res, next));

// health
app.get("/health", (req, res) => res.send("OK"));

// global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
});

export default app;
