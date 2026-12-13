import { createBrowserRouter, Navigate } from 'react-router'
import { AppLayout } from '@/layouts/AppLayout'
import { CharacterDetailPage } from '@/pages/CharacterDetailPage'
import { CharactersPage } from '@/pages/CharactersPage'
import { EpisodeDetailPage } from '@/pages/EpisodeDetailPage'
import { EpisodesPage } from '@/pages/EpisodesPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { RouteErrorPage } from '@/pages/RouteErrorPage'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        // Erros de renderização aparecem dentro do layout, mantendo a navegação.
        errorElement: <RouteErrorPage />,
        children: [
          { index: true, element: <Navigate to="/personagens" replace /> },
          { path: 'personagens', element: <CharactersPage /> },
          { path: 'personagens/:id', element: <CharacterDetailPage /> },
          { path: 'episodios', element: <EpisodesPage /> },
          { path: 'episodios/:id', element: <EpisodeDetailPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
