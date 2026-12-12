
import { useState, useEffect } from 'react';
import api from '../services/api';
import './TodoList.css';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    window.location.href = '/login';
  };

  // READ : Charger les Todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await api.get('/todos');
      setTodos(res.data);
      setError('');
    } catch (err) {
      setError('Impossible de charger les tâches (vérifie ta connexion ou ton token).');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // CREATE : Ajouter un nouveau Todo
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const res = await api.post('/todos', {
        title: newTitle.trim(),
      });
      setTodos([res.data, ...todos]);
      setNewTitle('');
      setError('');
    } catch (err) {
      setError("Erreur lors de l'ajout de la tâche.");
    }
  };

  // UPDATE : Cocher / Décocher
  const handleToggle = async (todo) => {
    try {
      const res = await api.put(`/todos/${todo.id}`, {
        title: todo.title,
        isCompleted: !todo.isCompleted,
      });

      setTodos(
        todos.map((t) => (t.id === todo.id ? res.data : t))
      );
    } catch (err) {
      setError('Erreur lors de la mise à jour.');
    }
  };

  // UPDATE : Modifier le titre
  const handleSaveEdit = async (todo) => {
    if (!editingTitle.trim()) {
      setEditingId(null);
      return;
    }

    try {
      const res = await api.put(`/todos/${todo.id}`, {
        title: editingTitle.trim(),
        isCompleted: todo.isCompleted,
      });

      setTodos(
        todos.map((t) => (t.id === todo.id ? res.data : t))
      );

      setEditingId(null);
      setError('');
    } catch (err) {
      setError('Erreur lors de la modification.');
    }
  };

  // DELETE : Supprimer un Todo
  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      setError('Erreur lors de la suppression.');
    }
  };

  // Calculs
  const completedCount = todos.filter(
    (t) => t.isCompleted
  ).length;

  const totalCount = todos.length;

  const progressPercent =
    totalCount === 0
      ? 0
      : Math.round((completedCount / totalCount) * 100);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  return (
    <main className="todo-page">

      <div className="todo-bg-orb todo-bg-orb-one" />
      <div className="todo-bg-orb todo-bg-orb-two" />
      <div className="todo-bg-orb todo-bg-orb-three" />

      <div className="todo-shell">

        {/* HEADER */}
        <header className="todo-topbar">

          <a className="todo-brand" href="/" aria-label="Lina-TODO accueil">
            <span className="todo-brand-icon">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
                <path d="m7.5 12.2 3 3 6.5-7" />
              </svg>
            </span>
            <span>Lina-TODO</span>
          </a>

          <div className="todo-topbar-actions">

            <div className="todo-topbar-note">
              <span className="todo-status-dot" />
              Votre espace personnel
            </div>

            <button
              type="button"
              className="todo-logout-btn"
              onClick={handleLogout}
              title="Se déconnecter"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M10 17l5-5-5-5M15 12H3" />
                <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
              </svg>
              <span>Se déconnecter</span>
            </button>

          </div>
        </header>

        <section className="todo-content">

          {/* PAGE HEADING */}
          <div className="todo-heading-row">

            <div className="todo-heading-copy">
              <span className="todo-eyebrow">ESPACE DE TRAVAIL</span>

              <h1 className="todo-title">
                Mes tâches<span>.</span>
              </h1>

              <p className="todo-subtitle">
                Organisez votre journée. Avancez à votre rythme.
              </p>
            </div>

            <div className="todo-summary-card">

              <div className="todo-summary-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18V6A1.5 1.5 0 0 1 5 4.5Z" />
                  <path d="m7.5 12 2.7 2.7 6.3-6.4" />
                </svg>
              </div>

              <div>
                <strong>
                  {completedCount}
                  <span>/{totalCount}</span>
                </strong>
                <small>Tâches terminées</small>
              </div>

            </div>
          </div>

          {/* PROGRESS */}
          <section className="todo-progress-card" aria-label="Progression des tâches">

            <div className="todo-progress-top">
              <div>
                <span className="todo-section-label">
                  VOTRE PROGRESSION
                </span>
                <p>Chaque étape compte, continuez comme ça !</p>
              </div>

              <strong className="todo-progress-percent">
                {progressPercent}%
              </strong>
            </div>

            <div className="todo-progress-track">
              <div
                className="todo-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

          </section>

          {/* ERROR */}
          {error && (
            <div className="todo-error" role="alert">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4m0 4h.01" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* WORKSPACE */}
          <section className="todo-workspace">

            <div className="todo-workspace-heading">
              <div>
                <span className="todo-section-label">
                  VOTRE ORGANISATION
                </span>
                <h2>La liste du jour</h2>
              </div>

              <span className="todo-total-pill">
                {totalCount} tâche{totalCount !== 1 ? 's' : ''}
              </span>
            </div>

            {/* ADD TODO */}
            <form onSubmit={handleAdd} className="todo-form">

              <div className="todo-input-wrapper">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>

                <input
                  type="text"
                  placeholder="Quelle est votre prochaine tâche ?"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  aria-label="Nouvelle tâche"
                />
              </div>

              <button
                type="submit"
                className="todo-add-btn"
                disabled={!newTitle.trim()}
              >
                <span>Ajouter une tâche</span>

                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>

            </form>

            {/* FILTERS */}
            <div className="todo-list-toolbar">

              <div className="todo-filters" role="group" aria-label="Filtrer les tâches">

                <button
                  type="button"
                  className={`todo-filter-btn ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  Toutes <span>{totalCount}</span>
                </button>

                <button
                  type="button"
                  className={`todo-filter-btn ${filter === 'active' ? 'active' : ''}`}
                  onClick={() => setFilter('active')}
                >
                  En cours <span>{totalCount - completedCount}</span>
                </button>

                <button
                  type="button"
                  className={`todo-filter-btn ${filter === 'completed' ? 'active' : ''}`}
                  onClick={() => setFilter('completed')}
                >
                  Terminées <span>{completedCount}</span>
                </button>

              </div>

              <span className="todo-list-hint">
                Double-cliquez sur un titre pour le modifier
              </span>

            </div>

            {/* TODO LIST */}
            {loading ? (

              <div className="todo-empty">
                <div className="todo-spinner" />
                <p>Chargement de vos tâches...</p>
              </div>

            ) : filteredTodos.length === 0 ? (

              <div className="todo-empty">

                <div className="todo-empty-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 3.8h10A2.2 2.2 0 0 1 19.2 6v14.2H4.8V6A2.2 2.2 0 0 1 7 3.8Z" />
                    <path d="M8 8h8M8 12h5m-5 4h3" />
                    <path d="m15.5 16.5 1.4 1.4 3-3" />
                  </svg>
                </div>

                <p className="todo-empty-title">
                  {filter === 'all'
                    ? 'Votre liste est encore vide'
                    : filter === 'active'
                    ? 'Toutes vos tâches sont terminées !'
                    : 'Aucune tâche terminée pour le moment'}
                </p>

                <span className="todo-empty-sub">
                  {filter === 'all'
                    ? 'Ajoutez votre première tâche et donnez le départ à votre journée.'
                    : filter === 'active'
                    ? 'Excellent travail. Vous avez terminé toutes vos tâches en cours.'
                    : 'Les tâches que vous terminerez apparaîtront ici.'}
                </span>

              </div>

            ) : (

              <ul className="todo-list">

                {filteredTodos.map((todo) => (

                  <li
                    key={todo.id}
                    className={`todo-item ${todo.isCompleted ? 'completed' : ''} ${
                      editingId === todo.id ? 'editing' : ''
                    }`}
                  >

                    <div className="todo-item-left">

                      <button
                        type="button"
                        aria-label={
                          todo.isCompleted
                            ? 'Marquer comme non terminée'
                            : 'Marquer comme terminée'
                        }
                        className={`todo-checkbox ${todo.isCompleted ? 'checked' : ''}`}
                        onClick={() => handleToggle(todo)}
                      >
                        {todo.isCompleted && (
                          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="m5 12.5 4.5 4.5L19 7" />
                          </svg>
                        )}
                      </button>

                      {editingId === todo.id ? (

                        <input
                          type="text"
                          className="todo-edit-input"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveEdit(todo);
                            if (e.key === 'Escape') setEditingId(null);
                          }}
                          autoFocus
                        />

                      ) : (

                        <span
                          className="todo-item-text"
                          onDoubleClick={() => {
                            setEditingId(todo.id);
                            setEditingTitle(todo.title);
                          }}
                        >
                          {todo.title}
                        </span>

                      )}

                    </div>

                    <div className="todo-actions">

                      {editingId === todo.id ? (

                        <>
                          <button
                            type="button"
                            className="todo-icon-btn save"
                            title="Enregistrer"
                            aria-label="Enregistrer"
                            onClick={() => handleSaveEdit(todo)}
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="m5 12.5 4.5 4.5L19 7" />
                            </svg>
                          </button>

                          <button
                            type="button"
                            className="todo-icon-btn cancel"
                            title="Annuler"
                            aria-label="Annuler"
                            onClick={() => setEditingId(null)}
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="m6 6 12 12M18 6 6 18" />
                            </svg>
                          </button>
                        </>

                      ) : (

                        <>
                          <button
                            type="button"
                            className="todo-icon-btn edit"
                            title="Modifier"
                            aria-label="Modifier"
                            onClick={() => {
                              setEditingId(todo.id);
                              setEditingTitle(todo.title);
                            }}
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="m14.5 5.5 4 4M4 20l4.2-.9L19 8.3a2.1 2.1 0 0 0-3-3L5.2 16.1 4 20Z" />
                            </svg>
                          </button>

                          <button
                            type="button"
                            className="todo-icon-btn delete"
                            title="Supprimer"
                            aria-label="Supprimer"
                            onClick={() => handleDelete(todo.id)}
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m3.5 3v6m5-6v6" />
                            </svg>
                          </button>
                        </>

                      )}

                    </div>

                  </li>

                ))}

              </ul>

            )}

          </section>

          {/* FOOTER */}
          <footer className="todo-footer">
            <span>
              Fait avec soin par <strong>Lina-TODO</strong>
            </span>
            <span>
              Organisez votre journée. Simplifiez votre vie.
            </span>
          </footer>

        </section>
      </div>
    </main>
  );
}
