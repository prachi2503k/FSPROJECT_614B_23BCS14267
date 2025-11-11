import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { addFolder, deleteFolder, moveToTrash, restoreFolder, permanentlyDeleteFolder } from '@/redux/folderSlice';
import { RootState } from '@/redux/store';

const Folders: React.FC = () => {
  const dispatch = useDispatch();
  const folders = useSelector((state: RootState) => state.folder.folders);
  const trash = useSelector((state: RootState) => state.folder.trash);
  const [newFolderName, setNewFolderName] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [viewTrash, setViewTrash] = useState(false); // To toggle between folders and trash

  useEffect(() => {}, []);

  const handleCreateFolder = () => {
    if (newFolderName) {
      dispatch(addFolder(newFolderName));
      setNewFolderName('');
    }
  };

  const handleMoveToTrash = (folderId: string) => {
    dispatch(moveToTrash(folderId)); // Move the folder to trash
  };

  const handleRestoreFolder = (folderId: string) => {
    dispatch(restoreFolder(folderId)); // Restore the folder from trash
  };

  const handleDeleteFolderPermanently = (folderId: string) => {
    const confirmation = window.confirm("Are you sure you want to permanently delete this folder?");
    if (confirmation) {
      dispatch(permanentlyDeleteFolder(folderId)); // Permanently delete from trash
    }
  };

  const safeFolders = viewTrash ? trash : folders;

  return (
    <div className="folders-container">
      <Header />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div className="folder-actions">
            <div className="folder-create">
              <input
                type="text"
                placeholder="Create New Folder"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="folder-input"
              />
              <button onClick={handleCreateFolder} className="create-folder-btn">Create Folder</button>
            </div>
            <div className="view-toggle">
              <button
                onClick={() => setViewMode('list')}
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              >
                Grid View
              </button>
              <button
                onClick={() => setViewTrash(!viewTrash)}
                className={`view-btn ${viewTrash ? 'active' : ''}`}
              >
                {viewTrash ? 'View Folders' : 'View Trash'}
              </button>
            </div>
          </div>

          <div className={`folder-list ${viewMode}`}>
            {safeFolders.length > 0 ? (
              safeFolders.map((folder) => (
                <div key={folder.id} className="folder-card"> {/* Ensure folder.id is a unique identifier */}
                  <Link to={`/folder/${folder.id}`} className="folder-link">
                    <h4>{folder.name}</h4>
                    <span className="folder-date">{new Date().toLocaleString()}</span>
                  </Link>
                  {!viewTrash ? (
                    <button
                      onClick={() => handleMoveToTrash(folder.id)} // Use folder.id for actions
                      className="delete-folder-btn"
                    >
                      Move to Trash
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => handleRestoreFolder(folder.id)} // Use folder.id for actions
                        className="restore-folder-btn"
                      >
                        Restore
                      </button>
                      <button
                        onClick={() => handleDeleteFolderPermanently(folder.id)} // Use folder.id for actions
                        className="delete-folder-btn"
                      >
                        Permanently Delete
                      </button>
                    </>
                  )}
                </div>
              ))
            ) : (
              <p>{viewTrash ? 'No folders in trash.' : 'No folders available.'}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Folders;
