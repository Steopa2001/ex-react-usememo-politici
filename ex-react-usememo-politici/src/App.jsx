import React, { useState, useEffect, useMemo } from "react";

function PoliticianCard({ name, image, position, biography }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>
        <strong>Posizione:</strong> {position}
      </p>
      <p>{biography}</p>
    </div>
  );
}

const MemoizedPoliticianCard = React.memo(PoliticianCard);

function App() {
  const [politicians, setPoliticians] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(` http://localhost:3333/politicians`)
      .then((resp) => resp.json())
      .then((data) => setPoliticians(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredPoliticians = useMemo(() => {
    return politicians.filter((politician) => {
      const isInName = politician.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const isInBio = politician.biography
        .toLowerCase()
        .includes(search.toLowerCase());
      return isInName || isInBio;
    });
  }, [politicians, search]);

  return (
    <div>
      <h1>Lista politici</h1>
      <input
        type="text"
        placeholder="Cerca per nome o biografia..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="politicians-list">
        {filteredPoliticians.map((politician) => (
          <MemoizedPoliticianCard key={politician.id} {...politician} />
        ))}
      </div>
    </div>
  );
}

export default App;

// 📌 Milestone 1: Recuperare e visualizzare i dati

//     Effettua una chiamata API a
//     http://localhost:3333/politicians

//     Salva la risposta in uno stato React (useState).

//     Mostra i politici in una lista di card, visualizzando almeno le seguenti proprietà:
//         Nome (name)
//         Immagine (image)
//         Posizione (position)
//         Breve biografia (biography)

// Obiettivo: Caricare e mostrare i politici in un’interfaccia chiara e leggibile.
// 📌 Milestone 2: Implementare la ricerca ottimizzata

//     Aggiungi un campo di ricerca (<input type="text">) sopra la lista dei politici.
//     Permetti all’utente di filtrare i risultati in base a nome o biografia (se il testo cercato è incluso). Suggerimento: Creare un array derivato filtrato, che viene aggiornato solo quando cambia la lista di politici o il valore della ricerca.
//     ❌ Non usare useEffect per aggiornare l’array filtrato.

// Obiettivo: Migliorare le prestazioni evitando ricalcoli inutili quando il valore della ricerca non cambia.
// 📌 Milestone 3: Ottimizzare il rendering delle card con React.memo

//     Attualmente, ogni volta che l’utente digita nella barra di ricerca, tutte le card vengono ri-renderizzate, anche quelle che non sono cambiate.
//     Usa React.memo() per evitare il ri-render delle card quando le loro props non cambiano.
//     Aggiungi un console.log() dentro il componente Card per verificare che venga renderizzato solo quando necessario.

// Obiettivo: Se la lista filtrata cambia, solo le nuove card devono essere renderizzate, mentre le altre rimangono in memoria senza essere ridisegnate.
