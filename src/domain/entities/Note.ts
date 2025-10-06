export class Note {
    constructor(
        public readonly id: string,
        public title: string,
        public content: string,
        public readonly createdAt: Date = new Date()
    ) {
        
    }
}