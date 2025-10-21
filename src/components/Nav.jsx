import { deleteArticle } from "../services/articleService"

export default function Nav({ articles, setArticle }) {

  return (
    <nav>
      {!articles
        ? "No articles"
        : articles.map((a) => (
            <>
            <p key={a.id} onClick={() => setArticle(a)}>
              {a.title}
            </p>
            <button onClick={() => deleteArticle(a.id)}>Delete</button>
            </>
          ))
          }
    </nav>
  )
}
