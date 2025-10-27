import Delete from "./Delete"
import Edit from "./Edit"
import NextPage from "./NextPage"

export default function Nav({
  articles,
  setArticle,
  searchQuery,
  setSearchQuery,
  setEditing,
  deleteAndUpdate,
  toNextPage,
  toFirstPage
}) {
  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.body.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <nav>
      <input
        type="text"
        placeholder="Search articles..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <br />
      {!filteredArticles.length
        ? "No articles"
        : filteredArticles.map((a) => (
            <>
              <div className="inNav">
                <p key={a.id} onClick={() => setArticle(a)}>
                  {a.title}
                </p>
                <Delete id={a.id} deleteAndUpdate={deleteAndUpdate} />
                <Edit
                  article={a}
                  setEditing={setEditing}
                  setArticle={setArticle}
                />
              </div>
            </>
          ))}
      <br />
      <button onClick={toNextPage}>Next Page</button>
      <button onClick={toFirstPage}>First Page</button>
    </nav>
  )
}
