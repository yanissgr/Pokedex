import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { api, commentsApi } from '../shared/api'

vi.mock('../shared/api', () => ({ api: { get: vi.fn() }, commentsApi: { post: vi.fn() } }))

const pikachu = {
  id: 25,
  name: 'pikachu',
  height: 4,
  weight: 60,
  sprites: { front_default: null },
  species: { url: 'https://pokeapi.co/api/v2/pokemon-species/25/' },
  types: [{ type: { name: 'electric' } }],
  abilities: [{ ability: { name: 'static', url: 'https://pokeapi.co/api/v2/ability/9/' } }],
  stats: [{ base_stat: 35, stat: { name: 'hp' } }],
}

const liste = {
  count: 1,
  results: [{ name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' }],
}

// Réponse du faux serveur selon l'URL demandée (liste, ou détails d'un Pokémon)
function fauxServeur(url: string) {
  if (url === '') return Promise.resolve({ data: liste })
  if (url.includes('pokemon-species')) return Promise.resolve({ data: { names: [{ name: 'Pikachu', language: { name: 'fr' } }] } })
  if (url.includes('ability')) return Promise.resolve({ data: { names: [{ name: 'Statik', language: { name: 'fr' } }] } })
  return Promise.resolve({ data: pikachu })
}

function renderApp() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  )
}

describe('Parcours utilisateur', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockReset()
    vi.mocked(commentsApi.post).mockReset()
    localStorage.clear()
  })

  it('affiche la liste, ouvre un Pokémon puis revient à la liste', async () => {
    vi.mocked(api.get).mockImplementation(fauxServeur as never)
    renderApp()

    // 1. La liste se charge et affiche la carte
    await userEvent.click(await screen.findByRole('heading', { name: 'Pikachu' }))

    // 2. On arrive sur la page de détails avec ses infos
    expect(await screen.findByRole('heading', { name: /#025 Pikachu/ })).toBeInTheDocument()
    expect(screen.getByText(/Statik/)).toBeInTheDocument()
    expect(screen.getByText('PV')).toBeInTheDocument()

    // 3. Le lien de retour ramène à la liste
    await userEvent.click(screen.getByRole('link', { name: /retour au pokédex/i }))
    expect(await screen.findByRole('heading', { name: 'Pikachu' })).toBeInTheDocument()
  })

  it('affiche une erreur puis recharge la liste au clic sur Réessayer', async () => {
    // Le premier appel échoue, les suivants fonctionnent
    vi.mocked(api.get).mockRejectedValueOnce(new Error('réseau KO'))
    vi.mocked(api.get).mockImplementation(fauxServeur as never)
    renderApp()

    expect(await screen.findByRole('alert')).toHaveTextContent('Erreur de chargement.')

    await userEvent.click(screen.getByRole('button', { name: /réessayer/i }))

    expect(await screen.findByRole('heading', { name: 'Pikachu' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('envoie un commentaire en POST puis l\'affiche sous le Pokémon', async () => {
    vi.mocked(api.get).mockImplementation(fauxServeur as never)
    vi.mocked(commentsApi.post).mockResolvedValue({ data: { id: 501 } })
    render(
      <MemoryRouter initialEntries={['/pokeDetails/25']}>
        <App />
      </MemoryRouter>
    )

    await userEvent.type(await screen.findByLabelText(/votre commentaire/i), 'Trop mignon')
    await userEvent.click(screen.getByRole('button', { name: /ajouter/i }))

    expect(commentsApi.post).toHaveBeenCalledWith('/comments', expect.objectContaining({ postId: 25, body: 'Trop mignon' }))
    expect(await screen.findByText('Trop mignon')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /notes du dresseur \(1\)/i })).toBeInTheDocument()
  })
})
