import useLocalStorage from './hooks/useLocalStorage';

function App() {
  // Normal Test
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [username, setUsername] = useLocalStorage('username', '');
  const [fontSize, setFontSize] = useLocalStorage('fontSize', 16);

  // Edge Case
  const [notifications, setNotifications] = useLocalStorage('notifications', false);
  const [favoriteMovies, setFavoriteMovies] = useLocalStorage('favoriteMovies', []);
  const [userSettings, setUserSettings] = useLocalStorage('userSettings', {
    language: 'English',
    autoplay: true,
  });

  function addMovie() {
    const movie = prompt('Enter a movie name:');
    if (movie) {
      setFavoriteMovies([...favoriteMovies, movie]);
    }
  }

  return (
    <div style={{
      ...styles.container,
      backgroundColor: theme === 'dark' ? '#1a1a1a' : '#ffffff',
      color: theme === 'dark' ? '#ffffff' : '#333333',
      fontSize: `${fontSize}px`,
    }}>
      <h1 style={styles.title}>useLocalStorage Custom Hook Demo</h1>
      <p style={styles.hint}>
        💾 Refresh the page — your preferences will be saved!
      </p>

      {/* Normal Test Case 1: Theme Toggle */}
      <div style={styles.card}>
        <h2>Normal Case 1: Theme Preference</h2>
        <p>Current theme: <strong>{theme}</strong></p>
        <button
          style={styles.button}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </div>

      {/* Normal Test Case 2: Username */}
      <div style={styles.card}>
        <h2>Normal Case 2: Username</h2>
        <p>Saved username: <strong>{username || 'None saved yet'}</strong></p>
        <input
          style={styles.input}
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      {/* Normal Test Case 3: Font Size */}
      <div style={styles.card}>
        <h2>Normal Case 3: Font Size</h2>
        <p>Current font size: <strong>{fontSize}px</strong></p>
        <button style={styles.button} onClick={() => setFontSize(fontSize + 2)}>
          Increase Font
        </button>
        <button style={styles.button} onClick={() => setFontSize(fontSize - 2)}>
          Decrease Font
        </button>
        <button style={styles.button} onClick={() => setFontSize(16)}>
          Reset Font
        </button>
      </div>

      {/* Edge Case 1: Boolean */}
      <div style={styles.card}>
        <h2>Edge Case 1: Boolean Value</h2>
        <p>Notifications: <strong>{notifications ? 'On' : 'Off'}</strong></p>
        <button
          style={styles.button}
          onClick={() => setNotifications(!notifications)}
        >
          Toggle Notifications
        </button>
      </div>

      {/* Edge Case 2: Array */}
      <div style={styles.card}>
        <h2>Edge Case 2: Array Value</h2>
        <p>Favorite Movies:</p>
        {favoriteMovies.length === 0 ? (
          <p>No favorites saved yet</p>
        ) : (
          <ul>
            {favoriteMovies.map((movie, index) => (
              <li key={index}>{movie}</li>
            ))}
          </ul>
        )}
        <button style={styles.button} onClick={addMovie}>
          Add Movie
        </button>
        <button style={styles.button} onClick={() => setFavoriteMovies([])}>
          Clear All
        </button>
      </div>

      {/* Edge Case 3: Object */}
      <div style={styles.card}>
        <h2>Edge Case 3: Object Value</h2>
        <p>Language: <strong>{userSettings.language}</strong></p>
        <p>Autoplay: <strong>{userSettings.autoplay ? 'On' : 'Off'}</strong></p>
        <button
          style={styles.button}
          onClick={() => setUserSettings({
            ...userSettings,
            language: userSettings.language === 'English' ? 'Spanish' : 'English',
          })}
        >
          Toggle Language
        </button>
        <button
          style={styles.button}
          onClick={() => setUserSettings({
            ...userSettings,
            autoplay: !userSettings.autoplay,
          })}
        >
          Toggle Autoplay
        </button>
      </div>

    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    minHeight: '100vh',
    transition: 'all 0.3s ease',
  },
  title: {
    textAlign: 'center',
    fontSize: '24px',
    whiteSpace: 'nowrap',
  },
  hint: {
    textAlign: 'center',
    color: '#888',
    fontStyle: 'italic',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '20px',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  button: {
    margin: '5px',
    padding: '8px 16px',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#007bff',
    color: 'white',
    cursor: 'pointer',
  },
  input: {
    padding: '8px',
    width: '100%',
    borderRadius: '4px',
    border: '1px solid #ddd',
    marginTop: '8px',
  },
};

export default App;