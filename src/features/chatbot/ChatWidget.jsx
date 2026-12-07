import { lazy, Suspense, useRef, useState } from 'react'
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

/** Floating chat button (bottom right) and the chat panel it opens. */
export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [chat, setChat] = useState(newChat)
  const buttonRef = useRef(null)
  const panelId = 'site-chat'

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
