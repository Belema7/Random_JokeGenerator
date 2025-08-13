import React, { useState, useEffect } from "react";

function RandomJokeGenerator() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fadeKey, setFadeKey] = useState(0); // Used to trigger animation

  const fetchJoke = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("https://official-joke-api.appspot.com/random_joke");
      if (!response.ok) throw new Error("Failed to fetch joke");
      const data = await response.json();
      setJoke(data);
      setFadeKey(prev => prev + 1); // Change key to restart animation
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-6">😂 Random Joke Generator</h1>

      {loading && <p className="text-gray-400">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {joke && (
        <div
          key={fadeKey}
          className="bg-gray-800 rounded-lg shadow-md p-6 text-center mb-6 w-full max-w-md animate-fadeIn"
        >
          <p className="text-lg">{joke.setup}</p>
          <p className="text-xl font-semibold mt-3">{joke.punchline}</p>
        </div>
      )}

      <button
        onClick={fetchJoke}
        className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-md transition-all"
      >
        Get New Joke
      </button>
    </div>
  );
}

export default RandomJokeGenerator;
