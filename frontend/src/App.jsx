import { useState } from 'react';
import BlurText from './blurText';
import MagnetLines from './MagnetLines';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!query) return;
    setLoading(true);
    setResponse('');
    setError('');

    try {
      const res = await fetch('/api/ask-gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResponse(data.response);
      }
    } catch (err) {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <BlurText text="Ask Gemini AI" blurAmount={2} transitionDuration={0.4} />
      <MagnetLines lineCount={10} lineColor="#007bff" attractionStrength={0.03} />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter your question..."
        disabled={loading}
      />
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Loading...' : 'Ask Gemini'}
      </button>
      {error && <p className="error">{error}</p>}
      {response && (
        <div className="response-box">
          <h2>Response:</h2>
          <div className="response-content">{response}</div>
        </div>
      )}
    </div>
  );
}

export default App;