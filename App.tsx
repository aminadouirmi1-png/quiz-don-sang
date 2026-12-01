
import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import './App.css'

function App() {
  const [page, setPage] = useState('home')

  return (
    <main className="welcome-screen">
      <div className="background-glow"></div>

      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">♜</span>
          BLOOD <span>QUEST</span>
        </div>
        <div className="edition">THE ULTIMATE CHALLENGE</div>
      </nav>

      {page === 'home' && (
        <section className="hero">
          <p className="eyebrow">THE BATTLE BEGINS</p>
          <h1>ONE BATTLE.<br /><span>ONE CHAMPION.</span></h1>
          <p className="description">
            Test your knowledge. Challenge your limits.
            <br />Only the strongest will claim the crown.
          </p>
          <div className="divider"><span></span> ✦ <span></span></div>
          <button className="start-button" onClick={() => setPage('admin')}>
            ENTER THE TOURNAMENT →
          </button>
          <p className="bottom-text">3 LEVELS • 35 QUESTIONS • 1 WINNER</p>
        </section>
      )}

      {page === 'admin' && (
        <section className="hero">
          <p className="eyebrow">WELCOME BACK</p>
          <h1>ORGANIZER<br /><span>ACCESS</span></h1>
          <p className="description">
            Manage your tournament.
            <br />Prepare the battle. Choose the champion.
          </p>
          <div className="divider"><span></span> ✦ <span></span></div>
          <div className="admin-panel">
            <h2>ESPACE ORGANISATEUR</h2>
            <p>ADMINISTRATOR DASHBOARD</p>
            <button className="start-button" onClick={() => setPage('dashboard')}>
              ACCESS DASHBOARD →
            </button>
          </div>
          <button className="back-button" onClick={() => setPage('home')}>
            ← BACK TO HOME
          </button>
        </section>
      )}

      {page === 'dashboard' && (
        <section className="dashboard">
          <div className="dashboard-heading">
            <div>
              <p className="eyebrow">CONTROL CENTER</p>
              <h1>ADMIN <span>PANEL</span></h1>
              <p className="description">Manage your BLOOD QUEST tournament</p>
            </div>
            <button className="back-button" onClick={() => setPage('admin')}>
              ← BACK
            </button>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>PARTICIPANTS</span>
              <strong>0</strong>
              <small>PLAYERS JOINED</small>
            </div>
            <div className="stat-card">
              <span>GAME STATUS</span>
              <strong className="status">WAITING</strong>
              <small>NOT STARTED</small>
            </div>
            <div className="stat-card">
              <span>CURRENT LEVEL</span>
              <strong>01</strong>
              <small>LEVEL 1 / 3</small>
            </div>
          </div>

          <div className="dashboard-content">
            <div className="dashboard-card qr-card">
              <p className="eyebrow">JOIN THE BATTLE</p>
              <h2>TOURNAMENT QR CODE</h2>
              
            <QRCodeSVG
            value={`http://10.189.206.183:5173/?join=1`}
            size={150}
            bgColor="#F4F0E8"
            fgColor="#8B101C"
            level="H"
            />

              <p>QR CODE WILL APPEAR HERE</p>
              <small>Participants will scan to join</small>
            </div>

            <div className="dashboard-card control-card">
              <p className="eyebrow">TOURNAMENT CONTROL</p>
              <h2>READY TO BEGIN?</h2>
              <p>
                When participants have joined, you can launch
                the tournament from this control center.
              </p>
              <button className="launch-button" disabled>
                LANCER LE JEU
              </button>
              <small>GAME LAUNCH WILL BE ACTIVATED LATER</small>
            </div>
          </div>

          <div className="dashboard-card players-card">
            <h2>PARTICIPANTS LOBBY</h2>
            <p>Waiting for players to join the tournament...</p>
            <div className="empty-players">NO PLAYERS YET</div>
          </div>
        </section>
      )}

      <footer>BLOOD QUEST <span>© 2026</span></footer>
    </main>
  )
}

export default App
