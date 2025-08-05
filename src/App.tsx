import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Detail from './pages/Detail'

function App() {
  return (
    <Router>  
      {/* router attiva il sistema di routing */}
      <Routes>
        {/* routes contiene tutte le possibili rotte */}
          {/* Rotta per la homepage */}
          {/* Rende visibile Home.tsx quando l’URL è esattamente / */}
        <Route path="/" element={<Home />} />
        {/* Rotta dinamica per dettaglio - usa :id per articoli specifici */}
         {/* :id è un parametro che cambia in base all'articolo selezionato */}
        <Route path="/articles/:id" element={<Detail />} />
      </Routes>
    </Router>
  )
}

export default App
