import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const ARRONDISSEMENTS = [
  'Ahuntsic-Cartierville',
  'Le Plateau-Mont-Royal',
  'Montréal-Nord',
  'Rosemont-La Petite-Patrie',
  'Ville-Marie',
];

const SUJETS = [
  'Déchets et recyclage',
  'Eau et aqueduc',
  'Travaux et voirie',
];

function BarreFiltre() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [dateOpen, setDateOpen] = useState(false);

  const arrondissement = searchParams.get('arrondissement') ?? '';
  const sujet          = searchParams.get('sujet') ?? '';
  const dateDebut      = searchParams.get('dateDebut') ?? '';
  const dateFin        = searchParams.get('dateFin') ?? '';

  function handleChange(e) {
    const next = new URLSearchParams(searchParams);
    if (e.target.value) {
      next.set(e.target.name, e.target.value);
    } else {
      next.delete(e.target.name);
    }
    setSearchParams(next);
  }

  function handleReset() {
    setSearchParams({});
    setDateOpen(false);
  }

  const hasFilters = arrondissement || sujet || dateDebut || dateFin;

  return (
    <div className="filter-bar">
      <select name="arrondissement" value={arrondissement} onChange={handleChange}>
        <option value="">Arrondissement</option>
        {ARRONDISSEMENTS.map(a => (
          <option key={a} value={a}>{a}</option>
        ))}
      </select>

      <div className="date-dropdown">
        <button
          type="button"
          className="date-dropdown-btn"
          onClick={() => setDateOpen(prev => !prev)}
        >
          Date
        </button>

        {dateOpen && (
          <div className="date-dropdown-panel">
            <label>
              Du
              <input type="date" name="dateDebut" value={dateDebut} onChange={handleChange} />
            </label>
            <label>
              Au
              <input type="date" name="dateFin" value={dateFin} onChange={handleChange} />
            </label>
          </div>
        )}
      </div>

      <select name="sujet" value={sujet} onChange={handleChange}>
        <option value="">Sujet</option>
        {SUJETS.map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      {hasFilters && (
        <button className="btn-reset" onClick={handleReset} type="button">
          Réinitialiser
        </button>
      )}
    </div>
  );
}

export default BarreFiltre;