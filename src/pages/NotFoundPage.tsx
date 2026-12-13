import { ButtonLink } from '../components/Button'

export function NotFoundPage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-20 text-center sm:px-8">
      <h1 className="font-display text-3xl font-bold">Page not found</h1>
      <p className="text-muted">The page you're looking for doesn't exist.</p>
      <ButtonLink to="/">See upcoming concerts</ButtonLink>
    </main>
  )
}
