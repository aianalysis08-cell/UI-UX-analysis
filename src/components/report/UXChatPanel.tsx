'use client'

import { useEffect, useRef } from 'react'
import { useChat } from '@ai-sdk/react'
import { Send, Bot, User, Loader2 } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { cn } from '@/lib/utils'

interface UXChatPanelProps {
  reportId: string
}

export function UXChatPanel({ reportId }: UXChatPanelProps) {
  const hookResult = (useChat as any)({
    api: `/api/report/${reportId}/chat`,
    initialMessages: [
      {
        id: 'welcome',
        role: 'assistant',
        content: "Hi! I'm CritiqUX Chat. Ask me any questions about this UX report, specific issues, or how to implement the recommendations.",
      },
    ],
  })

  const { 
    messages = [], 
    input = '', 
    handleInputChange = () => {}, 
    handleSubmit = (e: any) => e.preventDefault(), 
    isLoading = false, 
    error 
  } = hookResult

  // Auto-scroll to bottom
  const messagesEndRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <GlassCard className="flex flex-col h-[500px] border-[var(--border-strong)]">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-[var(--border-subtle)] bg-[var(--glass-bg)] shrink-0">
        <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] flex items-center justify-center">
          <Bot size={18} className="text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">UX Copilot</h3>
          <p className="text-xs text-[var(--text-muted)]">Ask questions about this analysis</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((m: any) => (
          <div
            key={m.id}
            className={cn(
              'flex gap-3 max-w-[85%]',
              m.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
            )}
          >
            {/* Avatar */}
            <div
              className={cn(
                'shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 border',
                m.role === 'user'
                  ? 'bg-[var(--bg-elevated)] border-[var(--border-default)] text-[var(--text-secondary)]'
                  : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
              )}
            >
              {m.role === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>

            {/* Bubble */}
            <div
              className={cn(
                'px-4 py-3 rounded-[var(--radius-md)] text-[14px] leading-relaxed',
                m.role === 'user'
                  ? 'bg-[var(--accent-primary)] text-white font-medium rounded-tr-sm'
                  : 'bg-[var(--bg-overlay)] border border-[var(--border-default)] text-[var(--text-primary)] rounded-tl-sm ai-prose whitespace-pre-wrap'
              )}
            >
              {m.content}
            </div>
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex gap-3 max-w-[85%] mr-auto">
            <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 border bg-indigo-500/10 border-indigo-500/20 text-indigo-400">
              <Bot size={14} />
            </div>
            <div className="px-4 py-3 rounded-[var(--radius-md)] bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-tl-sm flex items-center gap-2">
              <Loader2 size={14} className="animate-spin text-[var(--accent-primary)]" />
              <span className="text-xs text-[var(--text-muted)] animate-pulse">Thinking...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="text-center p-3 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-[var(--radius-md)]">
            Connection error. Please try again.
          </div>
        )}
        
        <div ref={messagesEndRef} className="h-1" />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-[var(--border-subtle)] bg-[var(--glass-bg)] shrink-0">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-[var(--radius-lg)] focus-within:border-[var(--accent-primary)] focus-within:ring-1 focus-within:ring-[var(--accent-primary)] transition-all"
        >
          <input
            value={input || ''}
            onChange={handleInputChange}
            placeholder="Ask about accessibility, design system, etc..."
            className="flex-1 bg-transparent border-none py-3.5 pl-4 pr-12 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-0"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !(input || '').trim()}
            className="absolute right-2 p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/10 transition-colors disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[var(--text-muted)]"
            aria-label="Send message"
          >
            <Send size={16} className={(input || '').trim() ? 'fill-current' : ''} />
          </button>
        </form>
      </div>
    </GlassCard>
  )
}
