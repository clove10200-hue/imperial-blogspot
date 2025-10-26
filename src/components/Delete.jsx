export default function Delete({id, deleteAndUpdate}){
    return(
        <button onClick={()=>deleteAndUpdate(id)}>Delete</button>
    )
}