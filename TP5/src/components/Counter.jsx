import { useState, useEffect, useCallback } from 'react';

const MIN_COUNT = -50;
const MAX_COUNT = 50;

function lireCompteur() {
  const saved = localStorage.getItem('mon_compteur_valeur');
  const valeur = saved === null ? 0 : Number(saved);
  return Number.isInteger(valeur) && valeur >= MIN_COUNT && valeur <= MAX_COUNT
    ? valeur
    : 0;
}

function lireHistorique() {
  try {
    const saved = localStorage.getItem('mon_compteur_historique');
    const actions = saved === null ? [] : JSON.parse(saved);
    return Array.isArray(actions) && actions.every((action) => typeof action === 'string')
      ? actions
      : [];
  } catch {

    return [];
  }
}

export default function Counter() {
  const [count, setCount] = useState(lireCompteur);
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('Aucun clic pour le moment');
  const [totalClics, setTotalClics] = useState(0);
  const [historique, setHistorique] = useState(lireHistorique);
  const [alerte, setAlerte] = useState('');

  useEffect(() => {
    document.title = 'Compteur : ' + count;
  }, [count]);

  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
  }, [count]);

  useEffect(() => {
    localStorage.setItem('mon_compteur_historique', JSON.stringify(historique));
  }, [historique]);

  const changerCompteur = useCallback((variation) => {
    const nouveauCompte = count + variation;

    if (nouveauCompte > MAX_COUNT) {
      setAlerte('Seuil maximal de 50 atteint !');
      return;
    }
    if (nouveauCompte < MIN_COUNT) {
      setAlerte('Seuil minimal de -50 atteint !');
      return;
    }

    setCount(nouveauCompte);
    setAlerte('');
    setMessage(variation > 0 ? 'Ajout de ' + variation : 'Retrait de ' + Math.abs(variation));
    setTotalClics((prev) => prev + 1);
    const action = variation > 0 ? '+' + variation : String(variation);
    setHistorique((prev) => [...prev, action]);
  }, [count]);

  useEffect(() => {
    const handleKeyDown = (event) => {

      const cible = event.target;
      if (
        event.ctrlKey || event.altKey || event.metaKey ||
        (cible instanceof HTMLElement &&
          (cible.isContentEditable || cible.matches('input, textarea, select')))
      ) {
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        changerCompteur(step);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        changerCompteur(-step);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [changerCompteur, step]);

  const handleReset = () => {
    setCount(0);
    setMessage('Remise à zéro');
    setTotalClics((prev) => prev + 1);
    setHistorique([]);
    setAlerte('');
  };

  const couleur = count > 0 ? 'positive' : count < 0 ? 'negative' : 'zero';

  return (
    <div className="counter-card">
      <div className={'counter-display ' + couleur}>{count}</div>

      <div className="btn-group">
        <button className="btn btn-dec" onClick={() => changerCompteur(-step)}>
          -{step}
        </button>
        <button className="btn btn-reset" onClick={handleReset}>
          Reset
        </button>
        <button className="btn btn-inc" onClick={() => changerCompteur(step)}>
          +{step}
        </button>
      </div>

      <div className="step-control">
        <label htmlFor="step-select">Pas d'incrémentation :</label>
        <select
          id="step-select"
          value={step}
          onChange={(event) => setStep(Number(event.target.value))}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      <p className="counter-help">Limites : -50 à +50. Clavier : ↑ ajouter, ↓ retirer.</p>
      {alerte && <p className="counter-alert" role="alert">{alerte}</p>}

      <div className="action-summary">
        <p role="status"><strong>Dernière action :</strong> {message}</p>
        <p><strong>Actions de cette session :</strong> {totalClics}</p>
        <p className="counter-help">Les actions bloquées ne sont pas comptées.</p>
        {historique.length > 0 && (
          <p className="counter-history">
            <strong>Historique :</strong> {historique.join(', ')}
          </p>
        )}
      </div>
    </div>
  );
}
