// src/components/StarredNotes.tsx
import React, { useEffect, useState } from 'react';
import { useNoteContext } from '@/context/NoteContext';

const StarredNotes: React.FC = () => {
  const { notes } = useNoteContext();
  const [starredNotes, setStarredNotes] = useState<any[]>([]);

  useEffect(() => {
    setStarredNotes(notes.filter(note => note.starred));
  }, [notes]);

  return (
    <div className="starred-notes">
      <h3>Starred Notes</h3>
      <div>
        {starredNotes.map((note) => (
          <div key={note.id} className="note">
            <h4>{note.title}</h4>
            <p>{note.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StarredNotes;
