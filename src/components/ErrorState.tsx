import { Button } from './Button'
import { AlertIcon } from './icons'

type ErrorStateProps = {
  title: string
  message?: string
  onRetry?: () => void
}

export function ErrorState({ title, message = 'Check your connection and try again.', onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-line bg-white px-6 py-12 text-center">
      <AlertIcon className="size-8 text-danger" />
      <p className="text-[17px] font-semibold">{title}</p>
      <p className="text-sm text-muted">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} className="mt-1 h-11!">
          Try again
        </Button>
      )}
    </div>
  )
}
