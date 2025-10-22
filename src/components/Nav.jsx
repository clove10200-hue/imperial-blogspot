import Delete from "./Delete"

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
            <Delete id={a.id}/>
            </>
          ))
          }
    </nav>
  )
}
