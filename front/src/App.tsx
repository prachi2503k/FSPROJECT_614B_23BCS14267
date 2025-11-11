
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';

// Styles
import '@/App.css';
import '@/index.css';

// Pages
import LandingPage from './pages/LandingPage';
import SignIn from './pages/Signin';
import SignUp from './pages/Signup';
import Home from './pages/Home';
import NoteEditor from './components/NoteEditor';

// Redux Store
import store from '@/redux/store';

// Context Providers
import { SidebarProvider } from './context/SidebarContext';
import { DarkModeProvider } from './context/DarkModeContext';
import { NoteProvider } from './context/NoteContext';

// Toast Notifications
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Sidebar Component Pages
import MyNotes from './pages/SidebarComponents/MyNotes';
import AddNote from './pages/SidebarComponents/AddNote';
import Folders from './pages/SidebarComponents/Folders';
import StarredNotes from './pages/SidebarComponents/StarredNotes';
import Tags from './pages/SidebarComponents/Tags';
import SharedWithMe from './pages/SidebarComponents/SharedWithMe';
import Search from './pages/SidebarComponents/Search';
import Help from './pages/SidebarComponents/Help';
import Trash from './pages/SidebarComponents/Trash';

// ... all your existing imports ...
import React, { useState } from 'react';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <Provider store={store}>
      <DarkModeProvider>
        <SidebarProvider>
          <NoteProvider>
            <Router>
              <div className="w-full h-full m-0 p-0">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/signup" element={<SignUp />} />

                  {/* Protected Routes (App Pages) */}
                  <Route path="/home" element={<Home searchTerm={searchTerm} setSearchTerm={setSearchTerm} />} />
                  <Route path="/note-editor" element={<NoteEditor />} />

                  {/* Sidebar Component Pages */}
                  <Route path="/my-notes" element={<MyNotes />} />
                  <Route path="/add-note" element={<AddNote />} />
                  <Route path="/folders" element={<Folders />} />
                  <Route path="/starred-notes" element={<StarredNotes />} />
                  <Route path="/tags" element={<Tags />} />
                  <Route path="/shared-with-me" element={<SharedWithMe />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/help" element={<Help />} />
                  <Route path="/trash" element={<Trash />} />
                </Routes>
                <ToastContainer />
              </div>
            </Router>
          </NoteProvider>
        </SidebarProvider>
      </DarkModeProvider>
    </Provider>
  );
};

export default App;
