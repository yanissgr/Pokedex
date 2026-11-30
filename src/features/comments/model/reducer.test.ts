import { describe, expect, it } from 'vitest'
import { commentsReducer, loadComments } from './reducer'
import type { Comment } from './types'

const commentaire: Comment = { id: 'a', pokemonId: 25, text: 'Salut', date: '2026-11-30T10:00:00.000Z' }

describe('commentsReducer', () => {
  it('ajoute le nouveau commentaire en tête de liste', () => {
    const ancien = { ...commentaire, id: 'b' }
    expect(commentsReducer([ancien], { type: 'added', comment: commentaire })).toEqual([commentaire, ancien])
  })

  it('ignore les données invalides du localStorage', () => {
    localStorage.setItem('cle-test', JSON.stringify([commentaire, { id: 1 }, null]))
    expect(loadComments('cle-test')).toEqual([commentaire])
  })
})
