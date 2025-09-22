import axios from "axios"
import { useEffect, useState } from "react"

function Post ()
{
    const [post, setPost] = useState({})

    useEffect(() => {
        axios.get('http://localhost:8000/posts/1.json').then((response) => {
            setPost(response.data)
        })
    }, [])

    return (
        <>
        <h2>{post.name}</h2>
        <p>{post.description}</p>
    </>
    )
}

export default Post