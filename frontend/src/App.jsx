import { useState } from 'react';
import AuthForm from './components/AuthForm';
import TodoList from './components/TodoList';

function App() {
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('userEmail'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    setUserEmail(null);
  };

  if (!userEmail) {
    return <AuthForm onLoginSuccess={(email) => setUserEmail(email)} />;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ddd', paddingBottom: '12px' }}>
        <div>
          <h2 style={{ margin: 0 }}>Mes Todos</h2>
          <small style={{ color: '#666' }}>Connecté en tant que : <strong>{userEmail}</strong></small>
        </div>
        <button onClick={handleLogout} style={{ padding: '8px 14px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Déconnexion
        </button>
      </header>

      <TodoList />
    </div>
  );
}

export default App;