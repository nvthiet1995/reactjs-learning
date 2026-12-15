import './App.css'

function App() {
  const user = 'Thiet';
  const left = 0;

  return (
    <div className="app">
      <header>
        <h1>TaskFlow</h1>
        <span>Hi, {user}</span>
      </header>
      <main>
        <ul>
          <li>Learn JSX</li>
          <li>Build TaskFlow</li>
          <li>Write tests</li>
        </ul>
        {left > 0 && <p>{left} tasks to go</p>}
      </main>
    </div>
  );
}

export default App
