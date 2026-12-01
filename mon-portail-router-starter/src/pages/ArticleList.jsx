import api from '../services/api';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);


  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categorie, setCategorie] = useState('Tous');
  useEffect(() => {
    const controller = new AbortController();
    api.get('/articles', { signal: controller.signal })
      .then(response => setArticles(response.data))
      .catch(() => { if (!controller.signal.aborted) setError('Catalogue indisponible.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  if (loading) return <p>Chargement du catalogue…</p>;
  if (error) return <p role="alert">{error}</p>;
  const selection = articles.filter(article => categorie === 'Tous' || article.categorie === categorie);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1.7rem', fontWeight: 'bold' }}>Catalogue des Articles ({articles.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ Nouvel Article</Link>
      </div>

      <div className="filters">
        {['Tous', 'Architecture', 'Front-End', 'Back-End', 'Cybersecurite'].map(nom => (
          <button key={nom} aria-pressed={categorie === nom} onClick={() => setCategorie(nom)}>{nom}</button>
        ))}
      </div>
      {selection.length === 0 && <p>Aucun article dans cette catégorie.</p>}
      <div className="card-grid">
        {selection.map((article) => (
          <div key={article.id} className="card">
            <div>
              <span className="badge">{article.categorie}</span>
              <h3 style={{ fontSize: '1.2rem', margin: '10px 0 6px' }}>{article.titre}</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Auteur : {article.auteur}</p>
              <p style={{ marginTop: '10px', color: '#334155' }}>{article.contenu}</p>
            </div>
            <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
              <Link to={`/articles/${article.id}`} style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>
                Lire le detail &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
