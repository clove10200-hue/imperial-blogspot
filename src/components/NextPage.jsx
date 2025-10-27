export default function NextPage(articles, toNextPage){
    return(
        <button onClick={()=>toNextPage(articles)}>Next Page</button>
    )
}