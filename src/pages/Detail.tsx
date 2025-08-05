import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import type { Article } from '../types/Article'

const Detail = () => {
  //  Otteniamo l’ID dalla URL (es. /articles/15738)
  const { id } = useParams()
  const [article, setArticle] = useState<Article | null>(null)

  useEffect(() => {
    // 🔎 Fetch del singolo articolo usando l’ID
    axios.get(`https://api.spaceflightnewsapi.net/v4/articles/${id}`)
      .then(res => {
        console.log('Articolo dettagliato:', res.data) // Debug
        setArticle(res.data)
      })
      .catch(err => console.error('Errore nel fetch dettaglio:', err))
  }, [id]) //  Rieffettua il fetch se cambia l’ID

  if (!article) return <p>Caricamento...</p>

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{article.title}</h1>
      <img
        src={article.image_url}
        alt={article.title}
        style={{ width: '100%', borderRadius: '8px' }}
      />
      <p><strong>Sito:</strong> {article.news_site}</p>
      <p><strong>Data pubblicazione:</strong> {new Date(article.published_at).toLocaleString()}</p>
      <p>{article.summary}</p>
      <p>
        <a href={article.url} target="_blank" rel="noreferrer">
          🔗 Vai all’articolo originale
        </a>
      </p>
    </div>
  )
}

export default Detail
