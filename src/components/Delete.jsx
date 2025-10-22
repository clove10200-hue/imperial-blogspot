import {deleteArticle, fetchArticles} from "../services/articleService"
import setArticles from "./App"

export default function Delete({id}){
    function deleteAndUpdate(id){
        deleteArticle(id)
        .then(fetchArticles()
        .then(setArticles))
    }
    return(
        <button onClick={()=> deleteAndUpdate(id)}>Delete</button>
    )
}