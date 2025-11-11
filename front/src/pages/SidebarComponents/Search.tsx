// src/components/Search.tsx
import React, { useState } from 'react';
import { useNoteContext } from '@/context/NoteContext';

const Search: React.FC = () => {
  const { notes } = useNoteContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  const handleSearch = () => {
    const results = notes.filter((note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(results);
  };

  return (
    <div className="search">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search Notes"
      />
      <button onClick={handleSearch}>Search</button>

      <div>
        {searchResults.map((note) => (
          <div key={note.id} className="note">
            <h4>{note.title}</h4>
            <p>{note.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;
