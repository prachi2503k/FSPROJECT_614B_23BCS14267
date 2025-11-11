// src/context/NoteContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getAllNotes, createNote, deleteNote, updateNote, pinNote, starNote, searchNotes } from '../services/noteService';
import { getAllFolders, createFolder, deleteFolder, getFolderNotes } from '../services/folderService';

interface Note {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  date: string;
  reminder: string | null;
  pinned: boolean;
  starred: boolean;
  folderId?: string;
}

interface Folder {
  id: string;
  name: string;
  createdAt: string;
  notes: any[];
}

interface NoteContextType {
  notes: Note[];
  folders: Folder[];
  fetchNotes: () => void;
  createNewNote: (noteData: any) => void;
  deleteNoteById: (id: string) => void;
  updateNoteById: (id: string, noteData: any) => void;
  pinNoteById: (id: string, isPinned: boolean) => void;
  starNoteById: (id: string, isStarred: boolean) => void;
  searchNotesByQuery: (query: string) => void;
  fetchFolders: () => void;
  createNewFolder: (folderData: any) => void;
  deleteFolderById: (id: string) => void;
  getNotesByFolderId: (folderId: string) => void;
}

const NoteContext = createContext<NoteContextType | undefined>(undefined);

export const NoteProvider: React.FC = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);

  useEffect(() => {
    fetchNotes();
    fetchFolders();
  }, []);

  const fetchNotes = async () => {
    const allNotes = await getAllNotes();
    setNotes(allNotes);
  };

  const fetchFolders = async () => {
    const allFolders = await getAllFolders();
    setFolders(allFolders);
  };

  const createNewNote = async (noteData: any) => {
    const newNote = await createNote(noteData);
    setNotes([...notes, newNote]);
  };

  const deleteNoteById = async (id: string) => {
    await deleteNote(id);
    setNotes(notes.filter((note) => note.id !== id));
  };

  const updateNoteById = async (id: string, noteData: any) => {
    const updatedNote = await updateNote(id, noteData);
    setNotes(notes.map((note) => (note.id === id ? updatedNote : note)));
  };

  const pinNoteById = async (id: string, isPinned: boolean) => {
    const updatedNote = await pinNote(id, isPinned);
    setNotes(notes.map((note) => (note.id === id ? updatedNote : note)));
  };

  const starNoteById = async (id: string, isStarred: boolean) => {
    const updatedNote = await starNote(id, isStarred);
    setNotes(notes.map((note) => (note.id === id ? updatedNote : note)));
  };

  const searchNotesByQuery = async (query: string) => {
    const result = await searchNotes(query);
    setNotes(result);
  };

  const createNewFolder = async (folderData: any) => {
    const newFolder = await createFolder(folderData);
    setFolders([...folders, newFolder]);
  };

  const deleteFolderById = async (id: string) => {
    await deleteFolder(id);
    setFolders(folders.filter((folder) => folder.id !== id));
  };

  const getNotesByFolderId = async (folderId: string) => {
    const notesInFolder = await getFolderNotes(folderId);
    return notesInFolder;
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        folders,
        fetchNotes,
        createNewNote,
        deleteNoteById,
        updateNoteById,
        pinNoteById,
        starNoteById,
        searchNotesByQuery,
        fetchFolders,
        createNewFolder,
        deleteFolderById,
        getNotesByFolderId,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
};

export const useNoteContext = () => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error('useNoteContext must be used within a NoteProvider');
  }
  return context;
};
