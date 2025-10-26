import { timestampToDate } from "../services/articleService"

export default function Article({ article }) {
  return (
    <article>
      {!article ? (
        <p>No article selected</p>
      ) : (
        <section>
          <h2>{article.title}</h2>
          <p className="date">{`Posted: ${timestampToDate(article.date)}`}</p>
          <p className="body">{article.body}</p>
        </section>
      )}
    </article>
  )
}
