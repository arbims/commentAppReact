import { useEffect, useState } from "react"
import Loader from "./Loader.jsx"
import Post from "./Post.jsx"
import axios from "axios"
import Comment from "./Comment.jsx"




function Comments ({id, type}) {
    const [loading, setLoading] = useState(true)
    const [comments, setComments] = useState([])

    useEffect(() => {
        axios
        .get("http://localhost:8000/comments.json", {
            params: { id, type },
        })
        .then((response) => {
            setComments(response.data.comments); // ✅ stocker les commentaires
        })
        .catch((error) => console.error(error))
        .finally(() => setLoading(false)); // ✅ loader désactivé
    }, [id, type]); // ✅ dépendances dynamiques

    return (
        <>
        <Post/>
        {!loading && comments.map((comment) => (
            <Comment key={comment.id} comment={comment} />
        ))}
    </>
    )
}

export default Comments