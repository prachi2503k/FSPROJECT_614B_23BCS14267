import React from 'react';
import { Note } from '../types/Note';

interface NoteListProps {
  notes: Note[];
  activeNote: Note | null;
  setActiveNote: (note: Note) => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, activeNote, setActiveNote }) => {
  return (
    <div>
      {notes.map(note => (
        <div
          key={note.id}
          onClick={() => setActiveNote(note)}
          className={`p-2 border rounded mb-2 cursor-pointer ${
            activeNote?.id === note.id ? 'bg-purple-100' : ''
          }`}
        >
          <h3 className="font-bold">{note.title}</h3>
          <p className="text-sm text-gray-600">
            {new Date(note.lastModified).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
