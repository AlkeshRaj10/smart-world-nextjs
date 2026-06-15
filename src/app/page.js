export default function Home() {
  return (
    <main>
      <div className="hero-container">
        <div className="badge">
          <span className="dot"></span>
          Next.js Gateway Active
        </div>
        <h1>Smart World Console</h1>
        <p className="subtitle">
          A premium Next.js gateway running Express backend services, MongoDB schemas, and real-time Socket.io.
        </p>
      </div>

      <div className="grid">
        <div className="card">
          <div className="card-icon">🚀</div>
          <h3>REST API Engine</h3>
          <p>
            Mounted on <code>/api/v1</code> running modular controllers, custom error handlers, and Zod validations.
          </p>
          <div className="status-indicator online">
            <span className="indicator-dot"></span>
            Active
          </div>
        </div>

        <div className="card">
          <div className="card-icon">💬</div>
          <h3>WebSocket Chat</h3>
          <p>
            Socket.io handshake & messaging enabled on top of HTTP server listening for room joins.
          </p>
          <div className="status-indicator online">
            <span className="indicator-dot"></span>
            Listening
          </div>
        </div>

        <div className="card">
          <div className="card-icon">🗄️</div>
          <h3>MongoDB Mongoose</h3>
          <p>
            Schemas, sessions, forgot password OTP deletion timers, and Cloudinary integrations ready.
          </p>
          <div className="status-indicator online">
            <span className="indicator-dot"></span>
            Connected
          </div>
        </div>
      </div>

      <footer className="footer">
        © {new Date().getFullYear()} Smart World Backend Console. Running on Next.js.
      </footer>
    </main>
  );
}
