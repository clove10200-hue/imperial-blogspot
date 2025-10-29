import { useEffect, useState } from "react"
import Nav from "./Nav"
import Article from "./Article"
import ArticleEntry from "./ArticleEntry"
import EditArticle from "./EditArticle"
import { SignIn, SignOut } from "./Auth"
import { useAuthentication } from "../services/authService"
import {
  fetchArticles,
  createArticle,
  editArticle,
  deleteArticle,
  fetchNextArticles,
} from "../services/articleService"
import "./App.css"

export default function App() {
  const [articles, setArticles] = useState([])
  const [article, setArticle] = useState(null)
  const [writing, setWriting] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [editing, setEditing] = useState(false)
  const user = useAuthentication()

  useEffect(() => {
    if (user) {
      fetchArticles().then(setArticles)
    }
  }, [user])

  function addArticle({ title, body }) {
    createArticle({ title, body }).then((article) => {
      setArticle(article)
      setArticles([article, ...articles])
      setWriting(false)
    })
  }

  async function updateArticle(id, { title, body }) {
    await editArticle(id, { title, body })
    const updated = await fetchArticles()
    setArticles(updated)
    setEditing(false)
    setArticle(null)
  }

  async function deleteAndUpdate(id) {
    if (confirm("Are you sure you want to delete this?")) {
      await deleteArticle(id)
      const updated = await fetchArticles()
      setArticles(updated)
      setArticle(null)
    } else {
      return
    }
  }

  async function toNextPage() {
    const updated = await fetchNextArticles()
    if(updated != null){
    setArticles(updated)
    }
  }

  async function toFirstPage(){
    const updated = await fetchArticles()
    setArticles(updated)
  }

  return (
    <div className="App">
      <header>
        HoloNewsNet Official Site
        {user && <button onClick={() => setWriting(true)}>New Article</button>}
        <img width="24" src="/src/assets/GNN.png"></img>
        <img width="24" src="/src/assets/HNN.png"></img>
        <img width="24" src="/src/assets/IPC.png"></img>

        {!user ? <SignIn /> : <SignOut />}
      </header>

      {!user ? (
        ""
      ) : (
        <Nav
          articles={articles}
          setArticle={setArticle}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setEditing={setEditing}
          deleteAndUpdate={deleteAndUpdate}
          toNextPage={toNextPage}
          toFirstPage={toFirstPage}
        />
      )}

      {!user ? (
        ""
      ) : writing ? (
        <ArticleEntry addArticle={addArticle} />
      ) : editing && article ? (
        <EditArticle article={article} updateArticle={updateArticle} />
      ) : (
        <Article article={article} />
      )}
    </div>
  )
}
