import { useEffect } from 'react'

const APP_NAME = 'Rick and Morty Dashboard'

export function useDocumentTitle(title: string | null | undefined) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME
  }, [title])
}
