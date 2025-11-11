import React, { useEffect, useState } from 'react';
import { noteService } from '@/services/noteService'; // Ensure this import matches your noteService export

const SharedWithMe = () => {
  const [sharedNotes, setSharedNotes] = useState<any[]>([]);

  useEffect(() => {
    // Fetch shared notes from the API
    const fetchSharedNotes = async () => {
      try {
        const notes = await noteService.getSharedNotes();
        setSharedNotes(notes);
      } catch (error) {
        console.error('Failed to fetch shared notes', error);
      }
    };

    fetchSharedNotes();
  }, []);

  return (
    <div className="shared-with-me-container">
      <h2>Shared with Me</h2>
      <div className="notes-list">
        {sharedNotes.length > 0 ? (
          sharedNotes.map((note) => (
            <div className="note" key={note._id}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <p>Shared by: {note.sharedBy}</p>
            </div>
          ))
        ) : (
          <p>No shared notes available.</p>
        )}
      </div>
    </div>
  );
};

export default SharedWithMe;
