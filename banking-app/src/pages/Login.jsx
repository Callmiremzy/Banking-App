import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(toastTimer.current);
    },
    []
  );

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    try {
      login(email, password);
      navigate("/dashboard");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="cl-login-page">
      <section className="cl-login-hero">
        <div className="cl-login-hero-logo">
          <span className="cl-logo-mark" aria-hidden="true">
            C
          </span>
          <span>MYBANK</span>
        </div>

        <div className="cl-login-hero-copy">
          <h1>Welcome to MyBank</h1>
          <p>Login to access your account</p>
        </div>

        <svg
          className="cl-login-illustration"
          viewBox="0 0 560 460"
          role="img"
          aria-hidden="true"
          focusable="false"
        >
          <ellipse cx="300" cy="430" rx="215" ry="18" fill="rgba(255,255,255,0.08)" />

          <line x1="470" y1="80" x2="470" y2="300" stroke="#d1d5db" strokeWidth="4" />
          <path d="M430 80 H510 L495 120 H445 Z" fill="#e5e7eb" />
          <line x1="430" y1="120" x2="510" y2="120" stroke="#9ca3af" strokeWidth="3" />

          <rect
            x="440"
            y="330"
            width="72"
            height="58"
            rx="10"
            fill="#111827"
            stroke="#374151"
            strokeWidth="2"
          />
          <path
            d="M476 330 C450 300 430 280 430 250 C460 255 476 280 476 310 Z"
            fill="#22c55e"
          />
          <path
            d="M476 330 C490 290 515 270 535 265 C530 300 510 320 485 332 Z"
            fill="#16a34a"
          />
          <path
            d="M476 330 C460 300 450 260 460 225 C482 250 485 290 476 330 Z"
            fill="#4ade80"
          />

          <path d="M70 350 H190 L202 430 H58 Z" fill="#fbbf24" />
          <path
            d="M100 350 C100 310 160 310 160 350"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="8"
            strokeLinecap="round"
          />

          <rect x="120" y="46" width="190" height="350" rx="26" fill="#111827" />
          <rect x="128" y="58" width="174" height="326" rx="19" fill="#ffffff" />
          <rect x="128" y="58" width="174" height="62" rx="19" fill="#fbbf24" />
          <rect
            x="143"
            y="78"
            width="52"
            height="7"
            rx="3.5"
            fill="#111827"
            opacity="0.75"
          />
          <rect
            x="143"
            y="94"
            width="28"
            height="5"
            rx="2.5"
            fill="#111827"
            opacity="0.45"
          />

          <circle cx="170" cy="150" r="7" fill="#fbbf24" />
          <circle cx="215" cy="150" r="7" fill="#e5e7eb" />
          <circle cx="260" cy="150" r="7" fill="#e5e7eb" />
          <line x1="177" y1="150" x2="208" y2="150" stroke="#e5e7eb" strokeWidth="2" />
          <line x1="222" y1="150" x2="253" y2="150" stroke="#e5e7eb" strokeWidth="2" />

          <rect x="145" y="190" width="78" height="50" rx="8" fill="#1f2937" />
          <rect x="154" y="200" width="42" height="5" rx="2.5" fill="#fbbf24" />
          <rect x="154" y="212" width="30" height="4" rx="2" fill="#9ca3af" />

          <rect x="163" y="215" width="78" height="50" rx="8" fill="#111827" />
          <rect x="172" y="225" width="42" height="5" rx="2.5" fill="#fbbf24" />
          <rect x="172" y="237" width="30" height="4" rx="2" fill="#9ca3af" />

          <rect
            x="145"
            y="285"
            width="55"
            height="6"
            rx="3"
            fill="#111827"
            opacity="0.75"
          />
          <rect x="145" y="300" width="36" height="5" rx="2.5" fill="#9ca3af" />
          <rect x="215" y="278" width="70" height="24" rx="6" fill="#fbbf24" />
          <rect
            x="227"
            y="287"
            width="46"
            height="6"
            rx="3"
            fill="#111827"
            opacity="0.8"
          />

          <circle cx="365" cy="128" r="24" fill="#f4c7a1" />
          <path
            d="M342 128 C340 98 390 98 388 128 C380 110 350 110 342 128 Z"
            fill="#111827"
          />
          <rect x="342" y="155" width="46" height="90" rx="20" fill="#1f2937" />
          <rect x="342" y="235" width="21" height="108" rx="10" fill="#111827" />
          <rect x="367" y="235" width="21" height="108" rx="10" fill="#111827" />
          <rect x="336" y="337" width="32" height="16" rx="8" fill="#fbbf24" />
          <rect x="367" y="337" width="32" height="16" rx="8" fill="#fbbf24" />

          <g transform="rotate(-14 360 220)">
            <rect x="305" y="190" width="112" height="68" rx="10" fill="#fbbf24" />
            <rect
              x="318"
              y="204"
              width="34"
              height="6"
              rx="3"
              fill="#111827"
              opacity="0.8"
            />
            <rect
              x="318"
              y="220"
              width="70"
              height="5"
              rx="2.5"
              fill="#111827"
              opacity="0.6"
            />
            <rect
              x="318"
              y="233"
              width="52"
              height="5"
              rx="2.5"
              fill="#111827"
              opacity="0.6"
            />
          </g>

          <path
            d="M355 175 C330 185 315 205 320 225"
            fill="none"
            stroke="#f4c7a1"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M382 175 C405 185 420 205 415 225"
            fill="none"
            stroke="#f4c7a1"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </svg>
      </section>

      <main className="cl-login-panel">
        <div className="cl-login-panel-inner">
          <div className="cl-login-apps">
            <p className="cl-login-apps-label">Get the app:</p>

            <div className="cl-login-stores">
              <button
                type="button"
                className="cl-store-badge"
                onClick={() => showToast("Google Play download is coming soon.")}
              >
                <i className="bx bxl-play-store cl-store-icon" aria-hidden="true" />
                <span className="cl-store-text">
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </button>

              <button
                type="button"
                className="cl-store-badge"
                onClick={() => showToast("App Store download is coming soon.")}
              >
                <i className="bx bxl-apple cl-store-icon" aria-hidden="true" />
                <span className="cl-store-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>
              </button>
            </div>
          </div>

          <div className="cl-login-card">
            <h1>Login to your account</h1>

            <form onSubmit={handleSubmit}>
              <div className="cl-field">
                <label htmlFor="cl-login-email">Email Address</label>
                <input
                  id="cl-login-email"
                  className="cl-input"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>

              <div className="cl-field">
                <label htmlFor="cl-login-password">Password</label>
                <div className="cl-input-wrap">
                  <input
                    id="cl-login-password"
                    className="cl-input cl-input-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="cl-eye-button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    <i
                      className={`bx ${showPassword ? "bx-show" : "bx-hide"}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {error && (
                <p className="cl-login-error" role="alert">
                  {error}
                </p>
              )}

              <div className="cl-reset-row">
                <button
                  type="button"
                  className="cl-link-button"
                  onClick={() => showToast("Password reset is coming soon.")}
                >
                  Reset Password?
                </button>
              </div>

              <button type="submit" className="cl-login-submit">
                Log in
              </button>
            </form>

            <p className="cl-signup-row">
              New user?{" "}
              <button
                type="button"
                className="cl-link-button"
                onClick={() => showToast("Account creation is coming soon.")}
              >
                Create an account
              </button>
            </p>
          </div>
        </div>

        <button
          type="button"
          className="cl-help-fab"
          aria-label="Help"
          onClick={() => showToast("Help centre is coming soon.")}
        >
          ?
        </button>
      </main>

      {toast && (
        <div className="cl-login-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

export default Login;
