import Delete from "./Delete"
import Edit from "./Edit"

export default function Nav({ articles, setArticle, searchQuery, setSearchQuery, setEditing}) {
  const filteredArticles = articles.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <nav>
      <input
        type="text"
        placeholder="Search articles..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <br/>
      {!filteredArticles.length
        ? "No articles"
        : filteredArticles.map((a) => (
          <>
            <p key={a.id} onClick={() => setArticle(a)}>
              {a.title}
            </p>
            <Delete id={a.id}/>
            <Edit article={a} setEditing={setEditing} setArticle={setArticle} />
            </>
          ))
          }
   </nav>
  )
}
