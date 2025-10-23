import Note from "../models/Note.js"

// get all notes
export async function getAllNotes(_, response) {
    try {
        const notes = await Note.find().sort({createdAt: -1}); // newest first. -1 will sort in desc
        response.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes controller", error);
        response.status(500).json({message : "Internal server error"});
   }
}

export async function getNoteById(request, response) {
    try {
        const note = await Note.findById(request.params.id);
        if (!note) return response.status(404).json({ message: "Note not found" });
        response.status(200).json(note);
    } catch (error) {
        console.error("Error in getNoteById controller", error);
        response.status(500).json({ message: "Internal server error" });
    }
}

export async function createNote(request, response) {
    try {
        const { title, content } = request.body;
        const newNote = new Note({ title, content });

        await newNote.save();
        response.status(201).json({message: "Note saved successfully"});
    } catch (error) {
        console.error("Error in createNote controller", error);
        response.status(500).json({message : "Internal server error"});
    }
}

export async function updateNote(request, response) {
    try {
        const { title, content } = request.body;
        const updatedNote = await Note.findByIdAndUpdate(request.params.id, { title, content });
        if (!updatedNote) return response.status(404).json({ message: "Not not found" });
        response.status(200).json({message: "Note updated successfully"});
    } catch (error) {
        console.error("Error in updateNote controller", error);
        response.status(500).json({ message: "Internal server error" });
    }
}

export async function deleteNote(request, response) {
    try {
        const deleteNote = await Note.findByIdAndDelete(request.params.id);
        if (!deleteNote) return response.status(404).json({ message: "Not not found" });
        response.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        console.error("Error in deleteNote controller", error);
        response.status(500).json({message: "Internal server error"}); 
    }
}