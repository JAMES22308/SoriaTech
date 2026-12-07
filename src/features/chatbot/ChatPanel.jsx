import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { ArrowUp, X } from 'lucide-react'
import { ChatText } from './ChatMessage'
import { streamChat } from './chatApi'
import { offlineReply } from './offline'

const SUGGESTIONS = [
  'What services do you offer?',
  'Can you explain business automation?',
  'Do you build AI assistants?',
  'How do I get a quote?',
]

const BUSY =
  "I'm getting a lot of questions right now. Please try again in a few minutes, or use the [Contact](/contact) page."
const FAILED =
  'Sorry, something went wrong on my side. Please try again, or reach the team through the [Contact](/contact) page.'

/**
 * The chat window. Conversation state lives in ChatWidget so it survives
 * the panel being closed and reopened, and page navigation.
 */
export default function ChatPanel({ id, chat, setChat, onClose }) {
  const { pathname } = useLocation()
  const [draft, setDraft] = useState('')
  const inputRef = useRef(null)
  const logRef = useRef(null)
  const abortRef = useRef(null)
  const { messages, pending, offline } = chat

  useEffect(() => {
    inputRef.current?.focus()
    return () => abortRef.current?.abort()
  }, [])

  // Escape closes the chat (from anywhere, as with other non-modal popovers).
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // Keep the newest exchange in view, but show a long reply from its start:
  // the visitor's question stays at the top and the answer reads downwards.
  useEffect(() => {
    const log = logRef.current
    if (!log) return
    const question = [...log.querySelectorAll('[data-role="user"]')].at(-1)
    log.scrollTop = question ? question.offsetTop - 12 : log.scrollHeight
  }, [messages])

  const update = (fn) => setChat((c) => ({ ...c, ...fn(c) }))
  const setLastReply = (content) =>
    update((c) => ({ messages: [...c.messages.slice(0, -1), { role: 'assistant', content }] }))

  async function send(text) {
    const question = text.trim()
    if (!question || pending) return
    setDraft('')
    const history = [...messages, { role: 'user', content: question }]
    update(() => ({ messages: [...history, { role: 'assistant', content: '' }], pending: true }))

    if (offline) {
      setLastReply(offlineReply(question))
      update(() => ({ pending: false }))
      return
    }

    const controller = new AbortController()
    abortRef.current = controller
    try {
      const result = await streamChat({
        messages: history,
        page: pathname,
        onText: setLastReply,
        signal: controller.signal,
      })
      if (result.status === 'offline') {
        setLastReply(offlineReply(question))
        update(() => ({ offline: true }))
      } else if (result.status === 'busy') setLastReply(BUSY)
      else if (result.status === 'error') setLastReply(FAILED)
    } catch {
      // Aborted because the panel closed: drop the unfinished reply.
      update((c) => ({ messages: c.messages.filter((m) => m.content) }))
    } finally {
      update(() => ({ pending: false }))
    }
  }

  function onKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      send(draft)
    }
  }

  // On small screens the panel covers the page, so close it after following a link.
  const onNavigate = () => {
    if (window.matchMedia('(max-width: 639px)').matches) onClose()
  }

  const showSuggestions = !messages.some((m) => m.role === 'user')

  return (
    <section
      id={id}
      role="dialog"
      aria-label="Chat with Soria Tech"
      className="st-chat-panel fixed inset-x-3 bottom-[5.25rem] z-[45] flex max-h-[min(36rem,calc(100dvh-7rem))] flex-col overflow-hidden rounded-xl border border-[#1d3338] bg-[#0a171b] shadow-[0_30px_90px_rgb(0_0_0/60%),0_0_0_1px_rgb(66_232_213/5%)] sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[23rem]"
    >
      {/* Title bar */}
      <header className="flex items-center gap-3 border-b border-[#1d3338] px-4 py-3">
        <span className="relative grid size-8 shrink-0 place-items-center rounded-md bg-accent font-display text-sm font-bold text-on-accent">
          S
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-[#0a171b] bg-live"
          />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm leading-tight font-semibold text-fg">Soria Tech assistant</h2>
          <p className="font-mono text-[10px] tracking-[0.12em] text-fg-3 uppercase">
            {offline ? 'Quick answers' : 'Ask about our services'}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="grid size-8 place-items-center rounded-md text-fg-2 transition-colors hover:bg-white/5 hover:text-fg"
        >
          <X aria-hidden="true" className="size-4" />
          <span className="sr-only">Close chat</span>
        </button>
      </header>

      {/* Conversation */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-busy={pending}
        className="relative flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 text-[13.5px] leading-relaxed"
      >
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} data-role="user" className="flex justify-end">
              <p className="max-w-[85%] rounded-lg rounded-br-sm bg-accent/15 px-3 py-2 whitespace-pre-wrap text-fg">
                <span className="sr-only">You: </span>
                {m.content}
              </p>
            </div>
          ) : (
            <div key={i} className="max-w-[92%] text-fg-2">
              <span className="sr-only">Assistant: </span>
              {m.content ? (
                <ChatText text={m.content} onNavigate={onNavigate} />
              ) : (
                <span className="inline-flex gap-1 py-2" aria-label="Assistant is typing">
                  <span className="st-chat-dot size-1.5 rounded-full bg-fg-3" />
                  <span className="st-chat-dot size-1.5 rounded-full bg-fg-3 [animation-delay:150ms]" />
                  <span className="st-chat-dot size-1.5 rounded-full bg-fg-3 [animation-delay:300ms]" />
                </span>
              )}
            </div>
          ),
        )}

        {showSuggestions && (
          <ul aria-label="Suggested questions" className="flex flex-wrap gap-2 pt-1">
            {SUGGESTIONS.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-[#1d3338] bg-[#06121a] px-3 py-1.5 text-left text-[12px] text-fg-2 transition-colors hover:border-accent/50 hover:text-fg"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Composer */}
      <form
        className="border-t border-[#1d3338] p-3"
        onSubmit={(e) => {
          e.preventDefault()
          send(draft)
        }}
      >
        <div className="flex items-end gap-2 rounded-lg border border-[#1d3338] bg-[#06121a] p-1.5 focus-within:border-accent/60">
          <label htmlFor={`${id}-input`} className="sr-only">
            Your question
          </label>
          <textarea
            id={`${id}-input`}
            ref={inputRef}
            rows={1}
            maxLength={1500}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask a question…"
            className="max-h-28 min-h-9 flex-1 resize-none bg-transparent px-2 py-2 text-[13.5px] text-fg placeholder:text-fg-3 focus:outline-none"
          />
          <button
            type="submit"
            disabled={pending || !draft.trim()}
            className="grid size-9 shrink-0 place-items-center rounded-md bg-accent text-on-accent transition-opacity disabled:opacity-40"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
            <span className="sr-only">Send</span>
          </button>
        </div>
        <p className="mt-2 px-1 text-[10.5px] leading-snug text-fg-3">
          {offline
            ? 'Quick answers from our website. For anything specific, use Contact.'
            : 'AI assistant: answers can be wrong. For project details, use Contact.'}
        </p>
      </form>
    </section>
  )
}
