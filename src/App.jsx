import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date())
  const [format24, setFormat24] = useState(true)
  const [showMilliseconds, setShowMilliseconds] = useState(false)
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [alarmTime, setAlarmTime] = useState('')
  const [alarmEnabled, setAlarmEnabled] = useState(false)
  const [showStopwatch, setShowStopwatch] = useState(false)
  const [stopwatchTime, setStopwatchTime] = useState(0)
  const [isStopwatchRunning, setIsStopwatchRunning] = useState(false)
  const [accentColor, setAccentColor] = useState('blue')
  const [batteryLevel, setBatteryLevel] = useState(100)
  const [weatherIcon, setWeatherIcon] = useState('☁️')
  const [cpuUsage, setCpuUsage] = useState(45)
  const [isOnline, setIsOnline] = useState(true)
  const [memoryUsage, setMemoryUsage] = useState(68)
  const [uptime, setUptime] = useState(0)
  const [clickCount, setClickCount] = useState(0)
  const [quote, setQuote] = useState('Time is precious')
  const [notification, setNotification] = useState('')
  const [isScreenSaver, setIsScreenSaver] = useState(false)
  const [fps, setFps] = useState(60)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
      setUptime(prev => prev + 1)
      if (uptime % 30 === 0 && uptime > 0) {
        setNotification('30 seconds passed!')
        setTimeout(() => setNotification(''), 3000)
      }
      // Auto theme switch every 2 minutes
      if (uptime % 120 === 0 && uptime > 0) {
        setIsDarkTheme(prev => !prev)
      }
    }, showMilliseconds ? 10 : 1000)
    setTimeout(() => setIsLoaded(true), 500)
    return () => clearInterval(timer)
  }, [showMilliseconds, uptime])

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 't') setIsDarkTheme(!isDarkTheme)
      if (e.key === 'f') setFormat24(!format24)
      if (e.key === 'm') setShowMilliseconds(!showMilliseconds)
      if (e.key === 's') setSoundEnabled(!soundEnabled)
      if (e.key === 'c') setAccentColor(accentColor === 'blue' ? 'green' : accentColor === 'green' ? 'red' : 'blue')
    }
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isDarkTheme, format24, showMilliseconds, soundEnabled, accentColor])

  const formatTime = (date) => {
    const hours = format24 ? date.getHours() : date.getHours() % 12 || 12
    const minutes = date.getMinutes().toString().padStart(2, '0')
    const seconds = date.getSeconds().toString().padStart(2, '0')
    const milliseconds = date.getMilliseconds().toString().padStart(3, '0')
    const ampm = format24 ? '' : ` ${date.getHours() >= 12 ? 'PM' : 'AM'}`
    
    return {
      hours: hours.toString().padStart(2, '0'),
      minutes,
      seconds,
      milliseconds,
      ampm
    }
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getTimezone = () => {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  }

  const formatStopwatch = (ms) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    const milliseconds = Math.floor((ms % 1000) / 10)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`
  }

  const { hours, minutes, seconds, milliseconds, ampm } = formatTime(time)

  return (
    <div className={`clock-container ${isDarkTheme ? 'dark' : 'light'} ${isLoaded ? 'loaded' : ''} ${isScreenSaver ? 'screensaver' : ''} accent-${accentColor}`}>
      {notification && (
        <div className="notification">
          🔔 {notification}
        </div>
      )}
      <div className="clock" onClick={() => {
        setClickCount(clickCount + 1)
        if (clickCount === 9) {
          setQuote('🎉 You found the easter egg! 🎉')
          setIsScreenSaver(true)
          setTimeout(() => {
            setIsScreenSaver(false)
            setQuote('Time is precious')
          }, 5000)
        }
      }}>
        <h1 className="clock-title">DigiClock</h1>
        <div className="time-display">
          <span className="time-segment">{hours}</span>
          <span className="separator">:</span>
          <span className="time-segment">{minutes}</span>
          <span className="separator">:</span>
          <span className="time-segment seconds">{seconds}</span>
          {showMilliseconds && (
            <>
              <span className="separator">.</span>
              <span className="time-segment milliseconds">{milliseconds}</span>
            </>
          )}
          {!format24 && <span className="ampm">{ampm}</span>}
        </div>
        
        <div className="progress-bar">
          <div className="progress-fill" style={{width: `${(parseInt(seconds) / 60) * 100}%`}}></div>
        </div>
        
        <div className="date-display">
          {formatDate(time)}
        </div>
        
        <div className="timezone-display">
          {getTimezone()}
        </div>
        
        <div className="battery-display">
          🔋 {batteryLevel}%
        </div>
        
        <div className="weather-display">
          {weatherIcon} 22°C
        </div>
        
        <div className="system-info">
          💻 CPU: {cpuUsage}% | 💾 RAM: {memoryUsage}% | 🎥 FPS: {fps} | {isOnline ? '🟢' : '🔴'} {isOnline ? 'Online' : 'Offline'}
        </div>
        
        <div className="uptime-display">
          ⏱️ Uptime: {Math.floor(uptime / 60)}m {uptime % 60}s
        </div>
        
        <div className="quote-display">
          “{quote}”
        </div>
        
        {alarmEnabled && (
          <div className="alarm-display">
            ⏰ Alarm: {alarmTime}
          </div>
        )}
        
        <div className="button-container">
          <button 
            className="format-toggle"
            onClick={() => setFormat24(!format24)}
          >
            {format24 ? '12H' : '24H'}
          </button>
          
          <button 
            className="format-toggle ms-toggle"
            onClick={() => setShowMilliseconds(!showMilliseconds)}
          >
            {showMilliseconds ? 'Hide MS' : 'Show MS'}
          </button>
          
          <button 
            className="format-toggle theme-toggle"
            onClick={() => setIsDarkTheme(!isDarkTheme)}
          >
            {isDarkTheme ? '☀️' : '🌙'}
          </button>
          
          <button 
            className="format-toggle fullscreen-toggle"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? '⛶️' : '⛶️'}
          </button>
          
          <button 
            className="format-toggle sound-toggle"
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>
          
          <button 
            className="format-toggle stopwatch-toggle"
            onClick={() => setShowStopwatch(!showStopwatch)}
          >
            {showStopwatch ? 'Clock' : 'Timer'}
          </button>
          
          <button 
            className="format-toggle color-toggle"
            onClick={() => setAccentColor(accentColor === 'blue' ? 'green' : accentColor === 'green' ? 'red' : 'blue')}
          >
            🎨
          </button>
        </div>
        
        <div className="version-info">
          v1.2.0 | Keys: T(theme), F(format), M(ms), S(sound), C(color) | Clicks: {clickCount}
        </div>
      </div>
    </div>
  )
}

export default App
