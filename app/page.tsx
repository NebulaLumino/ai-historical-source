'use client';

import { useState } from 'react';

export default function HistoricalSourcePage() {
  const [topic, setTopic] = useState('');
  const [era, setEra] = useState('');
  const [sourceType, setSourceType] = useState('all');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, era, sourceType }),
      });
      const data = await res.json();
      setResult(data.result || data.error || 'An error occurred.');
    } catch {
      setResult('Failed to generate analysis. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-amber-500/20 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <span className="text-3xl">📜</span>
          <div>
            <h1 className="text-xl font-bold text-amber-400">Historical Context & Primary Source Analyzer</h1>
            <p className="text-xs text-gray-400">AI-powered historical research companion</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 flex flex-col gap-8">
        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-amber-500/20 rounded-2xl p-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-amber-300">Historical Topic / Event</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. The Fall of Constantinople, Silk Road trade"
                className="bg-gray-800 border border-amber-500/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-amber-300">Time Period / Era</label>
              <input
                type="text"
                value={era}
                onChange={(e) => setEra(e.target.value)}
                placeholder="e.g. 15th Century, Late Antiquity"
                className="bg-gray-800 border border-amber-500/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-amber-300">Primary Source Type</label>
            <select
              value={sourceType}
              onChange={(e) => setSourceType(e.target.value)}
              className="bg-gray-800 border border-amber-500/30 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              <option value="all">All Source Types</option>
              <option value="documents">Written Documents (letters, decrees, chronicles)</option>
              <option value="archaeological">Archaeological (artifacts, inscriptions)</option>
              <option value="visual">Visual (paintings, maps, manuscripts)</option>
              <option value="oral">Oral Traditions & Testimonies</option>
              <option value="numeric">Numeric & Statistical Records</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Analyzing Sources…' : '🔍 Analyze Historical Context'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-amber-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-bold text-amber-300 mb-4 uppercase tracking-wider">Analysis Result</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </main>
    </div>
  );
}
