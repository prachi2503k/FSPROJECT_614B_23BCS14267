import api from './api';

// Fetch all notes
export const getAllNotes = async () => {
  try {
    const response = await api.get('/notes');
    return response.data;
  } catch (error) {
    console.error('Error fetching notes:', error);
    throw error;
  }
};

// Create a new note
export const createNote = async (noteData: any) => {
  try {
    const response = await api.post('/notes', noteData);
    return response.data;
  } catch (error) {
    console.error('Error creating note:', error);
    throw error;
  }
};

// Delete a note by ID
export const deleteNote = async (id: string) => {
  try {
    const response = await api.delete(`/notes/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting note:', error);
    throw error;
  }
};

// Update a note by ID
export const updateNote = async (id: string, noteData: any) => {
  try {
    const response = await api.put(`/notes/${id}`, noteData);
    return response.data;
  } catch (error) {
    console.error('Error updating note:', error);
    throw error;
  }
};

// Pin a note by ID
export const pinNote = async (id: string, pinned: boolean) => {
  try {
    const response = await api.patch(`/notes/${id}/pin`, { pinned });
    return response.data;
  } catch (error) {
    console.error('Error pinning note:', error);
    throw error;
  }
};

// Star a note by ID
export const starNote = async (id: string, starred: boolean) => {
  try {
    const response = await api.patch(`/notes/${id}/star`, { starred });
    return response.data;
  } catch (error) {
    console.error('Error starring note:', error);
    throw error;
  }
};

// Search notes based on query
export const searchNotes = async (query: string) => {
  try {
    const response = await api.get(`/notes/search?q=${query}`);
    return response.data;
  } catch (error) {
    console.error('Error searching notes:', error);
    throw error;
  }
};

// Get shared notes
export const getSharedNotes = async () => {
  try {
    const response = await api.get('/notes/shared');
    return response.data;
  } catch (error) {
    console.error('Error fetching shared notes:', error);
    throw error;
  }
};

// Export all as `noteService`
export const noteService = {
  getAllNotes,
  createNote,
  deleteNote,
  updateNote,
  pinNote,
  starNote,
  searchNotes,
  getSharedNotes,
};
