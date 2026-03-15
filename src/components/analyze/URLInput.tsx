'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Globe, ArrowRight, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface URLInputProps {
  onUrlSubmit: (url: string) => void
  isLoading: boolean
}

const urlSchema = z.object({
  url: z.string().url('Please enter a valid URL (e.g. https://example.com)'),
})

type URLForm = z.infer<typeof urlSchema>

export function URLInput({ onUrlSubmit, isLoading }: URLInputProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<URLForm>({
    resolver: zodResolver(urlSchema),
    mode: 'onChange',
  })

  const onSubmit = (data: URLForm) => {
    onUrlSubmit(data.url)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <div className="relative flex items-center group">
        <div className="absolute left-4 text-[var(--text-muted)] group-focus-within:text-[var(--accent-primary)] transition-colors">
          <Globe size={20} />
        </div>
        
        <input
          {...register('url')}
          type="url"
          placeholder="https://acme.com"
          disabled={isLoading}
          className={cn(
            'w-full h-14 pl-12 pr-32 rounded-full bg-[var(--bg-overlay)] border-2 border-[var(--border-default)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-4 focus:ring-[var(--accent-primary)]/10 transition-all shadow-sm',
            errors.url && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/10',
            isLoading && 'opacity-60 cursor-not-allowed'
          )}
        />
        
        <button
          type="submit"
          disabled={isLoading || !isValid}
          className="absolute right-1.5 h-11 px-5 rounded-full bg-[var(--accent-primary)] text-white font-medium hover:bg-[var(--accent-secondary)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md shadow-indigo-500/20"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Scanning</span>
            </>
          ) : (
            <>
              <span>Analyze</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </div>

      {errors.url && (
        <p className="mt-3 text-sm text-red-500 font-medium pl-4 animate-in slide-in-from-top-1">
          {errors.url.message}
        </p>
      )}

      <p className="mt-4 text-center text-xs text-[var(--text-muted)] max-w-sm mx-auto">
        We&apos;ll spin up a headless browser, capture the full page viewport, and send it to our AI engine.
      </p>
    </form>
  )
}
