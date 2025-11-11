import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaHome,
  FaStickyNote,
  FaPlus,
  FaFolder,
  FaStar,
  FaTags,
  FaShareAlt,
  FaSearch,
  FaCog,
  FaQuestionCircle,
  FaTrash,
  FaUserCircle,
  FaBars,
} from 'react-icons/fa';

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  const menuItems = [
    { icon: <FaHome />, text: 'Dashboard', path: '/home' },
    { icon: <FaStickyNote />, text: 'My Notes', path: '/my-notes' },
    { icon: <FaPlus />, text: 'Add Note', path: '/add-note' },
    { icon: <FaFolder />, text: 'Folders', path: '/folders' },
    { icon: <FaStar />, text: 'Starred Notes', path: '/starred-notes' },
    { icon: <FaTags />, text: 'Tags', path: '/tags' },
    { icon: <FaShareAlt />, text: 'Shared with Me', path: '/shared-with-me' },
    { icon: <FaSearch />, text: 'Search', path: '/search' },
    { icon: <FaCog />, text: 'Settings', path: '/settings' },
    { icon: <FaQuestionCircle />, text: 'Help', path: '/help' },
    { icon: <FaTrash />, text: 'Trash', path: '/trash' }, // Trash link
  ];

  return (
    <aside
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } h-full min-h-screen bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-100 shadow-md flex flex-col justify-between transition-all duration-300 py-6`}
    >
      {/* Top Section */}
      <div>
        {/* Toggle Button */}
        <div className="flex justify-center px-4 mb-6">
          <button onClick={toggleSidebar} className="flex items-center justify-center w-full">
            <FaBars className="text-2xl text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Avatar + Username */}
        {!isCollapsed && (
          <div className="flex items-center px-6 mb-6">
            <FaUserCircle className="text-4xl mr-3 text-gray-600 dark:text-gray-300 hover:text-gray-400 cursor-pointer transition-colors" />
            <span className="text-lg font-semibold">Shubham Singh</span>
          </div>
        )}

        <hr className="my-4 border-gray-300 dark:border-gray-700 mx-4" />

        {/* Menu Items */}
        <nav className="flex flex-col space-y-2 px-4">
          {menuItems.map((item) => (
            <Link
              key={item.text}
              to={item.path}
              className={`flex items-center p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800 ${
                location.pathname === item.path ? 'bg-gray-300 dark:bg-gray-700' : ''
              } transition-all duration-300`}
            >
              <div className="text-2xl">{item.icon}</div>
              {!isCollapsed && <span className="ml-3">{item.text}</span>}
            </Link>
          ))}
        </nav>
      </div>

      {/* Footer (Optional) */}
      {!isCollapsed && (
        <div className="px-4">
          <hr className="my-4 border-gray-300 dark:border-gray-700" />
          <div className="text-sm text-gray-500 dark:text-gray-400 text-center">
            © 2025 GoodNotes
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
