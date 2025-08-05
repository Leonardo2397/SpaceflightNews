import { useEffect, useState } from 'react'
import axios from 'axios'
import type { Article } from '../types/Article'
import ArticleCard from '../components/ArticleCard'

const Home = () => {
    // stato contenente gli articoli ricevuti da api
    const [articles, setArticles] = useState<Article[]>([])



    // useEffect: viene eseguito al primo render (come componentDidMount)
     useEffect(() => {
    axios.get('https://api.spaceflightnewsapi.net/v4/articles')
      .then(res => {
        console.log('Articoli ricevuti:', res.data.results) // 🔍 Debug
        setArticles(res.data.results) //  Salva i risultati nello stato
      })
      .catch(err => console.error('Errore nel fetch:', err))
  }, []) //  Array vuoto solo al primo render

    return (
          <div style={{ padding: '2rem' }}>
      <h1>🛰️ Spaceflight News</h1>


       {/* Container che mostra tutti gli articoli come card */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {articles.map(article => (
            //per ogni articolo mostra una artcilecard
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
    )
}

export default Home