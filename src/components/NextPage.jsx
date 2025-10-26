export default function NextPage(currentPage, nextPage){
    return(
        <button onClick={()=>nextPage(currentPage)}>Next Page</button>
    )
}