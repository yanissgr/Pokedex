import './App.css'
import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { CommentsProvider } from '../features/comments'

const Home = lazy(() => import('../pages/home').then(module => ({ default: module.Home })))
const PokeDetails = lazy(() => import('../pages/poke-details').then(module => ({ default: module.PokeDetails })))

function App() {
  return (
    <CommentsProvider>
      <Suspense fallback={<p className="app-loading" role="status">Chargement…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokeDetails/:id" element={<PokeDetails />} />
        </Routes>
      </Suspense>
    </CommentsProvider>
  )
}

export default App
