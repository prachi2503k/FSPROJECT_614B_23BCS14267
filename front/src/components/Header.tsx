import React from 'react'; 
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';
import SearchBar from './SearchBar';
import AvatarMenu from './AvatarMenu';
import NotificationMenu from './NotificationMenu';

interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchTerm, setSearchTerm }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white dark:bg-gray-800 shadow-md">
      {/* Left: App Title */}
      <div className="flex flex-col items-start leading-tight" style={{ fontFamily: 'Times New Roman, serif' }}>
        <h1 className="text-2xl font-bold flex">
          <span className="text-green-600">Good</span>
          <span className="text-sky-500">Notes</span>
        </h1>
        <span className="text-sm text-gray-500 dark:text-gray-300">Your Personal Notes Manager</span>
      </div>

      {/* Center: Search */}
      <div className="flex-grow flex justify-center">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      {/* Right: Icons and Button */}
      <div className="flex items-center space-x-8">
        <div className="flex flex-col items-center">
          <NotificationMenu />
          <span className="text-xs text-gray-500 dark:text-gray-300">Notifications</span>
        </div>
        <div className="flex flex-col items-center">
          <AvatarMenu />
          <span className="text-xs text-gray-500 dark:text-gray-300">Profile</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-all duration-300 shadow-md text-lg"
        >
          <FaSignOutAlt className="mr-2" size={26} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
