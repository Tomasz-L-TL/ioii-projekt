import { useEffect, useRef, useState } from 'react';
import { screens, type ScreenId } from './screens';
import { AdminSchedule } from './screens/AdminSchedule';
import { Login } from './screens/Login';
import { AdminBookings } from './screens/AdminBookings';
import { AdminRooms } from './screens/AdminRooms';
import { Calendar } from './screens/Calendar';
import { MyReservations } from './screens/MyReservations';
import { useSession } from './useSession';
import { errorMessage } from './api/client';

function readScreen(): ScreenId {
  return (
    screens.find((screen) => screen.id === window.location.hash.slice(1))?.id ??
    'UI-01'
  );
}
function readTheme(): 'light' | 'dark' {
  try {
    return localStorage.getItem('roombook-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}
export function App() {
  const auth = useSession();
  const [requested, setRequested] = useState(readScreen);
  const [theme, setTheme] = useState(readTheme);
  const [logoutError, setLogoutError] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);
  const logoutPending = useRef(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const session = auth.session;
  const admin = session?.user.role === 'ADMIN';
  // Ochrona zachodzi w renderze, zanim efekt znormalizuje hash.
  const screen: ScreenId = !session
    ? 'UI-01'
    : admin
      ? requested >= 'UI-04'
        ? requested
        : 'UI-04'
      : requested === 'UI-02' || requested === 'UI-03'
        ? requested
        : 'UI-02';
  const current = screens.find((item) => item.id === screen)!;
  const nav = session
    ? screens.filter((item) =>
        admin ? item.id >= 'UI-04' : item.id === 'UI-02' || item.id === 'UI-03',
      )
    : [];
  useEffect(() => {
    const change = () => {
      setRequested(readScreen());
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    if (auth.checking || auth.error) return;
    // Nie nadpisuj nawigacji, której hashchange nie zdążył jeszcze obsłużyć.
    if (readScreen() !== requested) return;
    if (window.location.hash !== `#${screen}`)
      window.history.replaceState(null, '', `#${screen}`);
    setRequested(screen);
  }, [screen, requested, auth.checking, auth.error]);
  useEffect(() => {
    document.title = `${auth.checking ? 'Sprawdzanie sesji' : current.title} · RoomBook`;
    titleRef.current?.focus();
  }, [current, auth.checking, session?.user.id]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('roombook-theme', theme);
    } catch {
      /* Motyw działa też bez magazynu. */
    }
  }, [theme]);
  useEffect(() => {
    setLogoutError('');
    setLoggingOut(false);
    logoutPending.current = false;
  }, [session]);
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          titleRef.current?.focus();
        }}
      >
        Przejdź do treści
      </a>
      <div className={`app-shell${session ? '' : ' app-shell--login'}`}>
        <div className="workspace">
          <header className="topbar">
            <div className="brand-group">
              <a
                className="brand"
                href={admin ? '#UI-04' : session ? '#UI-02' : '#UI-01'}
              >
                <span className="brand-mark" aria-hidden="true">
                  R
                </span>
                <h1>RoomBook</h1>
              </a>
              {session && (
                <p className="account-name">{session.user.displayName}</p>
              )}
            </div>
            {session && (
              <nav className="topbar-nav" aria-label="Nawigacja RoomBook">
                {nav.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={screen === item.id ? 'page' : undefined}
                  >
                    {item.short}
                  </a>
                ))}
              </nav>
            )}
            <div className="topbar-actions">
              <button
                type="button"
                className="theme-toggle"
                aria-label={
                  theme === 'light' ? 'Włącz ciemny motyw' : 'Włącz jasny motyw'
                }
                title={
                  theme === 'light' ? 'Włącz ciemny motyw' : 'Włącz jasny motyw'
                }
                aria-pressed={theme === 'dark'}
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {theme === 'light' ? (
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                    </>
                  ) : (
                    <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                  )}
                </svg>
              </button>
              {session && (
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={async () => {
                    if (logoutPending.current) return;
                    logoutPending.current = true;
                    setLoggingOut(true);
                    setLogoutError('');
                    try {
                      await session.api.logout(session.controller.signal);
                      if (!session.controller.signal.aborted) auth.ended();
                    } catch (error) {
                      if (!session.controller.signal.aborted)
                        setLogoutError(errorMessage(error));
                    } finally {
                      logoutPending.current = false;
                      if (!session.controller.signal.aborted)
                        setLoggingOut(false);
                    }
                  }}
                >
                  {loggingOut ? 'Wylogowywanie…' : 'Wyloguj'}
                </button>
              )}
            </div>
          </header>
          <main id="main-content">
            {logoutError && (
              <p className="notice" role="alert">
                {logoutError}
              </p>
            )}
            <div className="page-heading">
              <div>
                <h2 ref={titleRef} tabIndex={-1}>
                  {auth.checking
                    ? 'Sprawdzam sesję…'
                    : auth.error
                      ? 'Nie udało się sprawdzić sesji'
                      : current.title}
                </h2>
              </div>
            </div>
            <div className="live-notice" role="status">
              {auth.message}
            </div>
            {auth.error && (
              <div role="alert" className="notice">
                <p>{auth.error}</p>
                <button onClick={auth.retry}>Ponów sprawdzenie sesji</button>
              </div>
            )}
            {!auth.checking && !auth.error && (
              <div className="screen-content">
                {!session && <Login onLogin={auth.accept} />}
                {session &&
                  !admin &&
                  (screen === 'UI-03' ? (
                    <MyReservations key={session.user.id} api={session.api} />
                  ) : (
                    <Calendar key={session.user.id} api={session.api} />
                  ))}
                {session && admin && (
                  <div
                    key={`${session.user.id}-${screen}`}
                    className="screen-content"
                  >
                    {screen === 'UI-04' && <AdminRooms api={session.api} />}
                    {screen === 'UI-05' && <AdminBookings api={session.api} />}
                    {screen === 'UI-06' && (
                      <AdminSchedule
                        api={session.api}
                        block
                        administrator={session.user.displayName}
                      />
                    )}
                    {screen === 'UI-07' && (
                      <AdminSchedule
                        api={session.api}
                        administrator={session.user.displayName}
                      />
                    )}
                  </div>
                )}
              </div>
            )}
            <footer>RoomBook · Rzeczywiste dane · Europe/Warsaw</footer>
          </main>
        </div>
      </div>
    </>
  );
}
