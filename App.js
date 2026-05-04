import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [note, setNote] = useState('');
  const [logs, setLogs] = useState([]);

  // Load past logs from the database
  const fetchLogs = async () => {
    const res = await axios.get('http://localhost:5000/entries');
    setLogs(res.data);
  };

  useEffect(() => { fetchLogs(); }, []);

  // Save a new note
  const handleSubmit = async () => {
    await axios.post('http://localhost:5000/add', { content: note });
    setNote('');
    fetchLogs(); // Refresh the list
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Daily Journal</h1>
      <textarea 
        value={note} 
        onChange={(e) => setNote(e.target.value)}
        placeholder="What happened today?"
        style={{ width: '100%', height: '100px' }}
      />
      <button onClick={handleSubmit}>Save Entry</button>

      <hr />
      <div>
        {logs.map(log => (
          <div key={log._id} style={{ borderBottom: '1px solid #ccc', margin: '10px 0' }}>
            <small>{new Date(log.date).toLocaleDateString()}</small>
            <p>{log.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;