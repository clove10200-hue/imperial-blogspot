import { useEffect, useState } from "react"
import Nav from "./Nav"
import Article from "./Article"
import ArticleEntry from "./ArticleEntry"
import EditArticle from "./EditArticle"
import {SignIn, SignOut} from "./Auth"
import { useAuthentication } from "../services/authService"
import { fetchArticles, createArticle, editArticle, deleteArticle, fetchNextArticles} from "../services/articleService"
import "./App.css"



export default function App() {
  const [articles, setArticles] = useState([])
  const [article, setArticle] = useState(null)
  const [writing, setWriting] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [editing, setEditing] = useState(false)
  const user = useAuthentication()

  // This is a trivial app, so just fetch all the articles once, when
  // the app is loaded. A real app would do pagination. Note that
  // "fetchArticles" is what gets the articles from the service and
  // then "setArticles" writes them into the React state.
  useEffect(() => {
   if (user)
    {
      fetchArticles().then(setArticles)

    }
  }, [user])

  // Update the "database" *then* update the internal React state. These
  // two steps are definitely necessary.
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

  async function deleteAndUpdate(id){
    if  (confirm("Are you sure you want to delete this?")){
    await deleteArticle(id)
    const updated = await fetchArticles()
    setArticles(updated)
    setArticle(null)
    } else {
      return
    }
  }

  async function nextPage(currentPage){
    updated = await fetchNextArticles(currentPage)
    setArticles(updated)
  }

  return (
    <div className="App">
      <header>
        Blog 
        {user && <button onClick={() => setWriting(true)}>New Article</button>}
        {!user ? <SignIn/> : <SignOut/>}
      </header>

      {!user ? "" : <Nav articles={articles} setArticle={setArticle} searchQuery={searchQuery} setSearchQuery={setSearchQuery} setEditing={setEditing} deleteAndUpdate={deleteAndUpdate} nextPage={nextPage}/>}
      
      
      {!user ? ("") : 
      writing ? (
        <ArticleEntry addArticle={addArticle} />
      ) : editing && article ? (
        <EditArticle article={article} updateArticle={updateArticle} />
      ) : (
        <Article article={article} />
      )}
    </div>
  )
}
