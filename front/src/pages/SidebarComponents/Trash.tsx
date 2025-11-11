import React from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { restoreNote, permanentlyDeleteNote } from '@/redux/noteSlice';
import { restoreFolder, permanentlyDeleteFolder } from '@/redux/folderSlice';

const Trash: React.FC = () => {
  const dispatch = useDispatch();
  
  // Safely accessing notes and folders from Redux state
  const notes = useSelector((state: RootState) => state.notes?.notes || []);
  const folders = useSelector((state: RootState) => state.folders?.folders || []);
  
  // Filtering trashed notes and folders
  const trashedNotes = notes.filter(note => note.isTrashed);
  const trashedFolders = folders.filter(folder => folder.isTrashed);

  return (
    <div className="flex w-full h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <div className="p-4 overflow-auto">
          <h1 className="text-2xl font-bold mb-4">Trash</h1>

          {/* Folders */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Folders</h2>
            {trashedFolders.length === 0 ? (
              <p className="text-gray-500">No trashed folders</p>
            ) : (
              <ul className="space-y-2">
                {trashedFolders.map(folder => (
                  <li key={folder.id} className="bg-gray-100 p-3 rounded flex justify-between items-center">
                    <span>{folder.name}</span>
                    <div className="space-x-2">
                      <button onClick={() => dispatch(restoreFolder(folder.id))} className="text-blue-500">Restore</button>
                      <button onClick={() => dispatch(permanentlyDeleteFolder(folder.id))} className="text-red-500">Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Notes */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Notes</h2>
            {trashedNotes.length === 0 ? (
              <p className="text-gray-500">No trashed notes</p>
            ) : (
              <ul className="space-y-2">
                {trashedNotes.map(note => (
                  <li key={note.id} className="bg-white shadow-md p-3 rounded flex justify-between items-center">
                    <div>
                      <h3 className="font-medium">{note.title}</h3>
                      <p className="text-sm text-gray-600 truncate w-64">{note.content}</p>
                    </div>
                    <div className="space-x-2">
                      <button onClick={() => dispatch(restoreNote(note.id))} className="text-blue-500">Restore</button>
                      <button onClick={() => dispatch(permanentlyDeleteNote(note.id))} className="text-red-500">Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trash;
