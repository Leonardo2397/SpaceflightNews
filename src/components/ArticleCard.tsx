import type { Article } from '../types/Article'
import { Link } from 'react-router-dom'

interface Props {
  article: Article
}

const ArticleCard = ({ article }: Props) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      width: '300px',
      padding: '1rem',
    }}>
      <img
        src={article.image_url}
        alt={article.title}
        style={{ width: '100%', borderRadius: '8px' }}
      />
      <h3>{article.title}</h3>
      <p>
        <strong>Pubblicato:</strong>{' '}
        {new Date(article.published_at).toLocaleDateString()}
      </p>

      {/*  Link alla pagina dettaglio usando l’ID dell’articolo */}
      <Link to={`/articles/${article.id}`}>🔎 Leggi di più</Link>
    </div>
  )
}

export default ArticleCard
