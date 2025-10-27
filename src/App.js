import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1>Redux ToDo Application</h1>
        <p>Manage your tasks with Redux state management</p>
      </header>
      
      <main style={styles.main}>
        <AddTask />
        <ListTask />
      </main>
    </div>
  );
}

const styles = {
  app: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333'
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  }
};

export default App;