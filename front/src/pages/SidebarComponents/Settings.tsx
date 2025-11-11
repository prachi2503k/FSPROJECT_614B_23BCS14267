import React, { useState, useContext } from 'react';
import { ViewContext } from '@/context/ViewContext';

const Settings = () => {
  const { theme, setTheme } = useContext(ViewContext);
  const [accountInfo, setAccountInfo] = useState({
    username: 'User123',
    email: 'user@example.com',
  });

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value);
  };

  return (
    <div className="settings-container">
      <h2>Settings</h2>
      <div className="account-info">
        <h3>Account Info</h3>
        <p>Username: {accountInfo.username}</p>
        <p>Email: {accountInfo.email}</p>
      </div>

      <div className="theme-settings">
        <h3>Theme Settings</h3>
        <label htmlFor="theme-select">Select Theme:</label>
        <select id="theme-select" value={theme} onChange={handleThemeChange}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
    </div>
  );
};

export default Settings;
