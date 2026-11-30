import { createContext } from "react"
import type { Dispatch } from "react"
import type { CommentsAction, CommentsState } from "./types"

export interface CommentsContextValue {
    comments: CommentsState
    dispatch: Dispatch<CommentsAction>
}

export const CommentsContext = createContext<CommentsContextValue | null>(null)
