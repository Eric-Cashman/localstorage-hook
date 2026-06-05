# useLocalStorage Custom Hook

A React custom hook that syncs state with localStorage,
built with Vite. User preferences persist across page refreshes.

## Author
- Eric Cashman
- AD312

## How to Run

1. Clone the repository:
   git clone https://github.com/Eric-Cashman/localstorage-hook.git

2. Navigate into the project folder:
   cd localstorage-hook

3. Install dependencies:
   npm install

4. Start the app:
   npm run dev

5. Open your browser at:
   http://localhost:5173

## How It Works

The useLocalStorage hook works just like useState but
automatically saves values to localStorage whenever they
change and loads saved values when the page refreshes.

## Test Cases

### Normal Cases
1. Theme preference - dark/light mode persists on refresh
2. Username - text input persists on refresh
3. Font size - number value persists on refresh

### Edge Cases
1. Boolean value - notifications on/off persists
2. Array value - favorite movies list persists
3. Object value - user settings object persists

## Key Concepts Demonstrated
- Custom hooks (useLocalStorage)
- useState with initializer function
- useEffect for watching state changes
- localStorage API for browser storage
- JSON.stringify and JSON.parse for data serialization