export default function Edit({ article, setEditing, setArticle}){

    function handleEditClick() {
        setArticle(article)
        setEditing(true)
      }
    return(
        <>
            <button onClick={handleEditClick}>Edit</button>
        </>
        
    )
}