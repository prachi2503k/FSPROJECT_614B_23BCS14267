import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { moveToTrash, pinNote, fetchNotes } from '@/redux/noteSlice'; // 👈 updated
import { RootState } from '@/redux/store';

const MyNotes: React.FC = () => {
  const dispatch = useDispatch();
  const notes = useSelector((state: RootState) => state.note.notes);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const status = useSelector((state: RootState) => state.note.status);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchNotes());
    }
  }, [dispatch, status]);

  // Show only non-trashed notes
  const pinnedNotes = notes.filter(note => note.isPinned && !note.isTrashed);
  const unPinnedNotes = notes.filter(note => !note.isPinned && !note.isTrashed);
  const allNotes = [...pinnedNotes, ...unPinnedNotes];

  return (
    <div className="flex h-screen">
      <div className="w-64 border-r border-gray-200">
        <Sidebar />
      </div>

      <div className="flex flex-col flex-1">
        <Header />

        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="flex justify-between mb-4">
            <div>
              <button
                onClick={() => setViewMode('grid')}
                className={`mr-2 px-4 py-2 rounded ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white border'}`}
              >
                Grid View
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white border'}`}
              >
                List View
              </button>
            </div>
          </div>

          <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-3' : 'grid-cols-1'}`}>
            {allNotes.length > 0 ? (
              allNotes.map((note) => (
                <div key={note.id} className="bg-white p-4 rounded shadow">
                  <div className="flex justify-between items-start">
                    <h4 className="text-lg font-semibold">{note.title}</h4>
                    {note.isPinned && <span className="text-yellow-500 font-bold">📌</span>}
                  </div>
                  <p className="text-gray-600">{note.content}</p>
                  <div className="flex justify-end space-x-2 mt-2">
                    <button onClick={() => dispatch(pinNote(note.id))} className="text-sm text-yellow-500">
                      {note.isPinned ? 'Unpin' : 'Pin'}
                    </button>
                    <Link to={`/editnote/${note.id}`}>
                      <button className="text-sm text-blue-500">Edit</button>
                    </Link>
                    <button onClick={() => dispatch(moveToTrash(note.id))} className="text-sm text-red-500">
                      Move to Trash
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No notes available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyNotes;
