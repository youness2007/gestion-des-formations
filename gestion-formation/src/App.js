import React, { useState, useMemo } from "react";
import "./App.css";

const DOMAINES_DISPONIBLES = [
  "Développement Web",
  "Data & IA",
  "Cybersécurité",
  "Design UI/UX",
  "Gestion de projet",
];

const FORMATIONS_INITIALES = [
  {
    id: 1,
    intitule: "React & Redux Toolkit complet",
    domaine: "Développement Web",
    duree: 35,
    prix: 2500,
  },
  {
    id: 2,
    intitule: "Laravel API & Authentification Sanctum",
    domaine: "Développement Web",
    duree: 28,
    prix: 2200,
  },
  {
    id: 3,
    intitule: "MongoDB & Bases NoSQL",
    domaine: "Data & IA",
    duree: 21,
    prix: 1800,
  },
  {
    id: 4,
    intitule: "Introduction au Design UI/UX avec Figma",
    domaine: "Design UI/UX",
    duree: 14,
    prix: 1200,
  },
];

export default function App() {
  const [formations, setFormations] = useState(FORMATIONS_INITIALES);

  // États du formulaire d'ajout
  const [intitule, setIntitule] = useState("");
  const [domaine, setDomaine] = useState(DOMAINES_DISPONIBLES[0]);
  const [duree, setDuree] = useState("");
  const [prix, setPrix] = useState("");

  // États de recherche et filtrage
  const [recherche, setRecherche] = useState("");
  const [filtreDomaine, setFiltreDomaine] = useState("Tous");

  // Ajouter une formation
  const handleAjouter = (e) => {
    e.preventDefault();
    if (!intitule.trim() || !duree || !prix) return;

    const nouvelleFormation = {
      id: Date.now(),
      intitule: intitule.trim(),
      domaine,
      duree: Number(duree),
      prix: Number(prix),
    };

    setFormations([nouvelleFormation, ...formations]);

    // Réinitialiser le formulaire
    setIntitule("");
    setDomaine(DOMAINES_DISPONIBLES[0]);
    setDuree("");
    setPrix("");
  };

  // Supprimer une formation
  const handleSupprimer = (id) => {
    setFormations(formations.filter((f) => f.id !== id));
  };

  // Liste filtrée selon la recherche par intitulé et le domaine sélectionné
  const formationsFiltrees = useMemo(() => {
    return formations.filter((f) => {
      const matchIntitule = f.intitule
        .toLowerCase()
        .includes(recherche.toLowerCase());
      const matchDomaine =
        filtreDomaine === "Tous" || f.domaine === filtreDomaine;
      return matchIntitule && matchDomaine;
    });
  }, [formations, recherche, filtreDomaine]);

  return (
    <div className="container">
      <header className="header">
        <h1>Catalogue des Formations</h1>
        <p>
          Ajoutez, recherchez et filtrez vos formations par intitulé ou domaine.
        </p>
      </header>

      {/* Formulaire d'ajout */}
      <section className="card form-section">
        <h2>Ajouter une formation</h2>
        <form onSubmit={handleAjouter} className="form-grid">
          <input
            type="text"
            placeholder="Intitulé de la formation"
            value={intitule}
            onChange={(e) => setIntitule(e.target.value)}
            required
          />

          <select
            value={domaine}
            onChange={(e) => setDomaine(e.target.value)}
          >
            {DOMAINES_DISPONIBLES.map((dom) => (
              <option key={dom} value={dom}>
                {dom}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            placeholder="Durée (heures)"
            value={duree}
            onChange={(e) => setDuree(e.target.value)}
            required
          />

          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Prix (DH)"
            value={prix}
            onChange={(e) => setPrix(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary">
            + Ajouter
          </button>
        </form>
      </section>

      {/* Barre de recherche et filtre par domaine */}
      <section className="card filters-section">
        <input
          type="text"
          className="search-input"
          placeholder="Rechercher par intitulé..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <select
          className="filter-select"
          value={filtreDomaine}
          onChange={(e) => setFiltreDomaine(e.target.value)}
        >
          <option value="Tous">Tous les domaines</option>
          {DOMAINES_DISPONIBLES.map((dom) => (
            <option key={dom} value={dom}>
              {dom}
            </option>
          ))}
        </select>

        <span className="counter">
          {formationsFiltrees.length} formation
          {formationsFiltrees.length > 1 ? "s" : ""}
        </span>
      </section>

      {/* Affichage du catalogue */}
      <section className="grid-formations">
        {formationsFiltrees.length === 0 ? (
          <div className="empty-state">
            Aucune formation ne correspond à votre recherche.
          </div>
        ) : (
          formationsFiltrees.map((formation) => (
            <article key={formation.id} className="formation-card">
              <div className="card-top">
                <span className="badge">{formation.domaine}</span>
                <button
                  onClick={() => handleSupprimer(formation.id)}
                  className="btn-delete"
                  title="Supprimer cette formation"
                >
                  Supprimer
                </button>
              </div>
              <h3>{formation.intitule}</h3>
              <div className="card-details">
                <span>
                  <strong>Durée :</strong> {formation.duree} h
                </span>
                <span className="prix">{formation.prix.toLocaleString()} DH</span>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}