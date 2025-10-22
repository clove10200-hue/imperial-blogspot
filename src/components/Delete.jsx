import {deleteArticle, fetchArticles} from "../services/articleService"

export default function Delete({id, setArticles}){
    function deleteAndUpdate(id, setArticles){
        deleteArticle(id)
        .then(fetchArticles()
        .then(setArticles))
    }
    return(
        <button onClick={()=> deleteAndUpdate(id, setArticles)}>Delete</button>
    )
}