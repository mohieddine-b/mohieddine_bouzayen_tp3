import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Accueil({ prenom }) {
  return <h1>Salut, {prenom} 👋</h1>
}

function CompteurSimple() {
  const [valeur, setValeur] = useState(0)

  const augmenter = () => {
    setValeur(valeur + 1)
  }

  const diminuer = () => {
    setValeur(valeur - 1)
  }

  return (
    <div>
      <h2>Valeur actuelle : {valeur}</h2>
      <button onClick={augmenter}>+</button>
      <button onClick={diminuer}>-</button>
    </div>
  )
}

function FormulaireNom() {
  const [prenom, setPrenom] = useState('')

  const afficherMessage = () => {
    alert('Bonjour à toi, ' + prenom + ' !')
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Tape ton prénom ici"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />
      <button onClick={afficherMessage}>Dire bonjour</button>
    </div>
  )
}

function ListeCoursesPerso() {
  const [liste, setListe] = useState([])
  const [article, setArticle] = useState('')

  const ajouter = () => {
    if (article.trim() !== '') {
      setListe([...liste, article])
      setArticle('')
    }
  }

  return (
    <div>
      <h2>Ma liste de courses 🛒</h2>
      <input
        type="text"
        placeholder="Ajoute un produit"
        value={article}
        onChange={(e) => setArticle(e.target.value)}
      />
      <button onClick={ajouter}>Ajouter</button>
      <ul>
        {liste.map((produit, index) => (
          <li key={index}>{produit}</li>
        ))}
      </ul>
    </div>
  )
}

function App() {
  return (
    <>
      <Accueil prenom="Mohiddine" />
      <CompteurSimple />
      <FormulaireNom />
      <ListeCoursesPerso />
    </>
  )
}

export default App