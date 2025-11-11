import { v4 as uuidv4 } from 'uuid';
import React, { useState } from 'react';
import NoteEditor from '@/components/NoteEditor';  // Import your NoteEditor component
import Header from '@/components/Header';  // Import your Header component
import Sidebar from '@/components/Sidebar';  // Import your Sidebar component
import { useDispatch } from 'react-redux';
import { addNote } from '@/redux/noteSlice';  // Import the addNote action
import { addFolder } from '@/redux/folderSlice';  // Import the addFolder action (corrected import)

const AddNote: React.FC = () => {
  const dispatch = useDispatch();
  const [selectedFolder, setSelectedFolder] = useState<string>('');

  const handleSaveNote = (title: string, content: string, folder: string, reminder: boolean) => {
    if (!selectedFolder) {
      const newFolder = prompt('No folder selected. Please create a new folder:');
      if (newFolder) {
        dispatch(addFolder(newFolder));  // Dispatch to create new folder (corrected dispatch)
        setSelectedFolder(newFolder);
        alert(`Folder "${newFolder}" created and selected!`);
      } else {
        alert('Please select or create a folder to save the note.');
        return;
      }
    }

    dispatch(addNote({ title, content, folder: selectedFolder, reminder }));  // Dispatch note saving
    alert(`Note Saved Successfully in "${selectedFolder}" folder!`);
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-800">
      {/* Sidebar */}
      <Sidebar /> {/* Use the pre-existing Sidebar component */}

      {/* Main content */}
      <div className="ml-64 w-full">
        {/* Header */}
        <Header /> {/* Use the pre-existing Header component */}

        {/* NoteEditor Component */}
        <div className="mt-4">
          <NoteEditor onSave={handleSaveNote} />  {/* Pass the save handler to the NoteEditor */}
        </div>
      </div>
    </div>
  );
};

export default AddNote;
