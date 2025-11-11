import React, { useEffect, useState } from 'react'; 
import Header from '../components/Header'; 
import Sidebar from '../components/Sidebar'; 
import NoteList from '../components/NoteList'; 
import Dashboard from '@/pages/SidebarComponents/Dashboard';
import { Note } from '../types/Note'; 
import { getNotesFromLocalStorage, saveNotesToLocalStorage } from '../utils/localStorage'; 

const Home: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]); 
  const [activeNote, setActiveNote] = useState<Note | null>(null); 
  const [searchTerm, setSearchTerm] = useState(''); 
  const [selectedFolder, setSelectedFolder] = useState(''); 
  const [selectedTag, setSelectedTag] = useState('');

  useEffect(() => { 
    setNotes(getNotesFromLocalStorage()); 
  }, []);

  useEffect(() => { 
    saveNotesToLocalStorage(notes); 
  }, [notes]);

  const updateNote = (updatedNote: Note) => {
    const updatedNotes = notes.map(note => 
      note.id === updatedNote.id ? updatedNote : note 
    );
    setNotes(updatedNotes);
  };

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-800 w-full m-0 p-0">
      <Sidebar />
      <div className="flex-1 flex flex-col w-full m-0 p-0">
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <div className="flex flex-1 w-full m-0 p-0">
          <NoteList
            notes={filteredNotes}
            activeNote={activeNote}
            setActiveNote={setActiveNote}
            selectedFolder={selectedFolder}
            selectedTag={selectedTag}
          />
          {/* Dashboard now gets its data via context */}
          <Dashboard />
        </div>
      </div>
    </div>
  );
};

export default Home;
