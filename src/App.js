import React, { useState, useEffect } from 'react';
import katex from 'katex';

function App() {
  const [equations, setEquations] = useState([]);
  const [name, setName] = useState('');
  const [latex, setLatex] = useState('');

  // Load equations from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('equations');
    if (saved) setEquations(JSON.parse(saved));
  }, []);

  // Save equations to LocalStorage whenever they change
  useEffect(() => {
    localStorage.setItem('equations', JSON.stringify(equations));
  }, [equations]);

  const addEquation = (e) => {
    e.preventDefault();
    if (!name.trim() || !latex.trim()) return;
    setEquations([...equations, { name, latex }]);
    setName('');
    setLatex('');
  };

  // Delete function
  const deleteEquation = (index) => {
    const newEquations = equations.filter((_, i) => i !== index);
    setEquations(newEquations);
  };

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'Helvetica' }}>
      <h1>Malek's Equation App</h1>
      <form onSubmit={addEquation} style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Equation Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ marginRight: 8, padding: 4 }}
        />
        <input
          type="text"
          placeholder="LaTeX Code"
          value={latex}
          onChange={e => setLatex(e.target.value)}
          style={{ marginRight: 8, padding: 4, width: 200 }}
        />
        <button type="submit">Add</button>
      </form>
      <div>
        {equations.map((eq, idx) => (
          <div key={idx} style={{ marginBottom: 24, padding: 12, border: '1px solid #ccc', borderRadius: 8 }}>
            <strong>{eq.name}</strong>
            <div
              style={{ marginTop: 8 }}
              dangerouslySetInnerHTML={{
                __html: katex.renderToString(eq.latex, { throwOnError: false })
              }}
            />
            <button
              style={{
                marginTop: 8,
                background: '#f44336',
                color: 'white',
                border: 'none',
                borderRadius: 4,
                padding: '4px 8px',
                cursor: 'pointer'
              }}
              onClick={() => deleteEquation(idx)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;