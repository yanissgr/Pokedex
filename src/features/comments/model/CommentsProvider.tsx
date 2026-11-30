import { useEffect, useReducer } from "react"
import type { ReactNode } from "react"
import { CommentsContext } from "./context"
import { commentsReducer, loadComments } from "./reducer"

const STORAGE_KEY = "pokedex-comments"

function CommentsProvider({ children }: { children: ReactNode }) {
    const [comments, dispatch] = useReducer(commentsReducer, STORAGE_KEY, loadComments)

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(comments))
        } catch {
            return
        }
    }, [comments])

    return (
        <CommentsContext value={{ comments, dispatch }}>
            {children}
        </CommentsContext>
    )
}

export default CommentsProvider
