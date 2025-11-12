import { useState } from 'react'
import { getHoroscope } from './services/geminiservice'
import { ZODIAC_SIGNS, TIMEFRAMES, type Timeframe } from './constants/zodiac'
import './App.css'

function App() {
  const [selectedSign, setSelectedSign] = useState<string>('')
  const [timeframe, setTimeframe] = useState<Timeframe>('daily')
  const [horoscope, setHoroscope] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const handleGetHoroscope = async () => {
    if (!selectedSign) {
      setError('Please select a zodiac sign')
      return
    }

    setLoading(true)
    setError('')
    setHoroscope('')

    try {
      const result = await getHoroscope(selectedSign, timeframe)
      setHoroscope(result)
    } catch (err) {
      setError('Failed to get horoscope. Please check your API key.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <div className="stars"></div>
      <div className="twinkling"></div>
      
      <header className="app-header">
        <h1 className="app-title">✨ AI Astrology ✨</h1>
        <p className="app-subtitle">Discover your cosmic destiny with AI-powered insights</p>
      </header>

      <main className="main-content">
        <div className="controls-section">
          <div className="control-group">
            <label className="control-label">Select Your Zodiac Sign</label>
            <div className="zodiac-grid">
              {ZODIAC_SIGNS.map((sign) => (
                <button
                  key={sign.name}
                  className={`zodiac-card ${selectedSign === sign.name ? 'selected' : ''}`}
                  onClick={() => setSelectedSign(sign.name)}
                >
                  <div className="zodiac-symbol">{sign.symbol}</div>
                  <div className="zodiac-emoji">{sign.emoji}</div>
                  <div className="zodiac-name">{sign.name}</div>
                  <div className="zodiac-dates">{sign.dates}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label className="control-label">Choose Timeframe</label>
            <div className="timeframe-buttons">
              {TIMEFRAMES.map((tf) => (
                <button
                  key={tf}
                  className={`timeframe-button ${timeframe === tf ? 'active' : ''}`}
                  onClick={() => setTimeframe(tf)}
                >
                  {tf.charAt(0).toUpperCase() + tf.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <button 
            className="generate-button"
            onClick={handleGetHoroscope}
            disabled={loading || !selectedSign}
          >
            {loading ? '🔮 Reading the Stars...' : '🔮 Get My Horoscope'}
          </button>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {horoscope && (
          <div className="horoscope-section">
            <h2 className="horoscope-title">
              Your {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)} Horoscope
            </h2>
            <div className="horoscope-content">
              {horoscope.split('\n').map((line, idx) => (
                line.trim() && <p key={idx}>{line}</p>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by Google Gemini AI ✨</p>
      </footer>
    </div>
  )
}

export default App
