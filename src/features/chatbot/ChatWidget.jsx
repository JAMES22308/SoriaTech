import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

// The panel (and the site knowledge it carries) loads on first open.
const loadPanel = () => import('./ChatPanel')
const ChatPanel = lazy(loadPanel)

const GREETING = {
  role: 'assistant',
  content:
    "Kia ora! I'm the Soria Tech assistant. Ask me about our services, or tell me what you're trying to fix and I'll point you to the right page.",
}
// The conversation lives only in memory: it carries over while visitors move
// between pages, and a refresh starts a new chat. Nothing is stored.
const newChat = () => ({ messages: [GREETING], offline: false, pending: false })

// The "What can I help you with?" bubble: appears every minute, stays for
// 30 seconds, then hides, on repeat, while the chat is closed.
export const NUDGE_EVERY_MS = 60_000
export const NUDGE_SHOW_MS = 30_000

/** Runs the bubble's show/hide loop. Paused (and hidden) while the chat is open. */
function useNudge(paused) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (paused) return undefined
    let hideTimer
    const show = () => {
      setVisible(true)
      hideTimer = window.setTimeout(() => setVisible(false), NUDGE_SHOW_MS)
    }
    const loop = window.setInterval(show, NUDGE_EVERY_MS)
    return () => {
      window.clearInterval(loop)
      window.clearTimeout(hideTimer)
      setVisible(false)
    }
  }, [paused])
  return visible && !paused
}

/** Floating chat button (bottom right) and the chat panel it opens. */
export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [chat, setChat] = useState(newChat)
  const buttonRef = useRef(null)
  const panelId = 'site-chat'
  const nudge = useNudge(open)

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <>
      {open && (
        <Suspense fallback={null}>
          <ChatPanel id={panelId} chat={chat} setChat={setChat} onClose={close} />
        </Suspense>
      )}
      {/* Decorative for screen readers: the button below already says "Chat with us". */}
      <div
        aria-hidden="true"
        data-visible={nudge}
        className="st-chat-nudge pointer-events-none fixed right-[4.75rem] bottom-[1.375rem] z-[45] opacity-0 sm:right-[5.75rem] sm:bottom-[1.875rem]"
      >
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setOpen(true)}
          className="relative block rounded-xl rounded-br-sm border border-accent/40 bg-[#0a171b] px-3.5 py-2 text-left text-[13px] font-medium whitespace-nowrap text-fg shadow-[0_10px_30px_rgb(0_0_0/45%),0_0_18px_rgb(66_232_213/18%)]"
        >
          <span className="mr-1.5 inline-block origin-[70%_70%] animate-[st-wave_2.4s_ease-in-out_infinite]">
            👋
          </span>
          What can I help you with?
        </button>
      </div>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        onPointerEnter={loadPanel}
        onFocus={loadPanel}
        className="fixed right-4 bottom-4 z-[45] grid size-14 place-items-center rounded-full bg-accent text-on-accent shadow-[0_10px_30px_rgb(0_0_0/45%),0_0_24px_rgb(66_232_213/35%)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6"
      >
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <MessageCircle aria-hidden="true" className="size-6" />
        )}
        <span className="sr-only">{open ? 'Close chat' : 'Chat with us'}</span>
      </button>
    </>
  )
}
