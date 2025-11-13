import { useState } from 'react'
import './App.css'
import { calcAll } from './lib/aqi'

function App() {
  const [pmValue, setPmValue] = useState('')
  const [aqiResults, setAqiResults] = useState(null)

  const handleCalculate = () => {
    const pm = parseFloat(pmValue)
    if (!isNaN(pm) && pm >= 0) {
      const results = calcAll(pm)
      setAqiResults(results)
    } else {
      setAqiResults(null)
    }
  }

  const getCountryCategories = (country) => {
    const categories = {
      us: [
        { range: '0-50', category: 'Good', color: '#00e400' },
        { range: '51-100', category: 'Moderate', color: '#ffff00' },
        { range: '101-150', category: 'Unhealthy for Sensitive Groups', color: '#ff7e00' },
        { range: '151-200', category: 'Unhealthy', color: '#ff0000' },
        { range: '201-300', category: 'Very Unhealthy', color: '#8f3f97' },
        { range: '301-500', category: 'Hazardous', color: '#7e0023' }
      ],
      india: [
        { range: '0-50', category: 'Good', color: '#00e400' },
        { range: '51-100', category: 'Satisfactory', color: '#88d66c' },
        { range: '101-200', category: 'Moderately Polluted', color: '#ffff00' },
        { range: '201-300', category: 'Poor', color: '#ff7e00' },
        { range: '301-400', category: 'Very Poor', color: '#ff0000' },
        { range: '401-500', category: 'Severe', color: '#8b0000' }
      ],
      china: [
        { range: '0-50', category: 'Excellent', color: '#0099ff' },
        { range: '51-100', category: 'Good', color: '#00e400' },
        { range: '101-150', category: 'Lightly Polluted', color: '#ffff00' },
        { range: '151-200', category: 'Moderately Polluted', color: '#ff7e00' },
        { range: '201-300', category: 'Heavily Polluted', color: '#ff0000' },
        { range: '301-500', category: 'Severely Polluted', color: '#8f3f97' }
      ],
      eu: [
        { range: '0-50', category: 'Good', color: '#00e400' },
        { range: '51-100', category: 'Fair', color: '#ffff00' },
        { range: '101-150', category: 'Moderate', color: '#ff7e00' },
        { range: '151-200', category: 'Poor', color: '#ff0000' },
        { range: '201-300', category: 'Very Poor', color: '#8f3f97' },
        { range: '301-500', category: 'Extremely Poor', color: '#7e0023' }
      ]
    }
    return categories[country] || []
  }

  const getAQICategory = (aqi, country) => {
    const categories = getCountryCategories(country)
    for (let cat of categories) {
      const [min, max] = cat.range.split('-').map(Number)
      if (aqi >= min && aqi <= max) {
        return { category: cat.category, color: cat.color }
      }
    }
    return { category: 'Unknown', color: '#999999' }
  }

  return (
    <div className="app">
      <h1>Air Quality Index Calculator</h1>
      <p className="subtitle">Calculate AQI from PM2.5 values across different standards</p>

      <div className="input-section">
        <label htmlFor="pm-input">
          Enter PM2.5 Value (µg/m³):
        </label>
        <div className="input-group">
          <input
            id="pm-input"
            type="number"
            min="0"
            step="0.1"
            value={pmValue}
            onChange={(e) => setPmValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleCalculate()}
            placeholder="e.g., 25.5"
          />
          <button onClick={handleCalculate}>Calculate AQI</button>
        </div>
      </div>

      {aqiResults && (
        <div className="results">
          <h2>AQI Results</h2>
          <div className="results-container">
            {Object.entries(aqiResults).map(([country, aqi]) => {
              const { category, color } = getAQICategory(aqi, country)
              const categories = getCountryCategories(country)
              return (
                <div key={country} className="country-section">
                  <div className="country-header">
                    <h3>{country.toUpperCase()}</h3>
                    <div className="current-aqi">
                      <div
                        className="aqi-value"
                        style={{ backgroundColor: color }}
                      >
                        {aqi}
                      </div>
                      <p className="category">{category}</p>
                    </div>
                  </div>
                  <div className="category-legend">
                    {categories.map((cat, idx) => {
                      const isActive = aqi >= cat.range.split('-').map(Number)[0] &&
                                      aqi <= cat.range.split('-').map(Number)[1]
                      return (
                        <div
                          key={idx}
                          className={`legend-item ${isActive ? 'active' : ''}`}
                        >
                          <div
                            className="legend-color"
                            style={{ backgroundColor: cat.color }}
                          />
                          <div className="legend-info">
                            <span className="legend-range">{cat.range}</span>
                            <span className="legend-category">{cat.category}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
