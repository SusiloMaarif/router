import React, { useEffect, useMemo, useState } from 'react'
import {
  Bot,
  CircleDot,
  Home,
  Plug,
  Layers,
  BarChart3,
  RefreshCw,
  Check,
  ChevronDown,
  LayoutDashboard,
  Square,
  Mail,
  Video,
  Settings,
  MoreHorizontal,
  ShieldCheck,
  Cloud
} from 'lucide-react'

const providers = [
  'OpenAI',
  'Anthropic',
  'OpenRouter',
  'Gemini',
  'Groq',
  'Mistral',
  'Together AI',
  'Fireworks AI',
  'Nebius AI',
  'NVIDIA NIM',
  'Cloudflare',
  'Vertex AI'
]

const nav = [
  { label: 'Home', icon: Home },
  { label: 'Providers', icon: Plug },
  { label: 'Combos', icon: Layers },
  { label: 'Usage', icon: BarChart3 }
]

const bottomNav = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'CC Tools', icon: Square },
  { label: 'Temp Mail', icon: Mail },
  { label: 'Video', icon: Video },
  { label: 'Settings', icon: Settings },
  { label: 'More', icon: MoreHorizontal, active: true }
]

function useTelegram() {
  useEffect(() => {
    const tg = window.Telegram?.WebApp
    if (!tg) return
    tg.ready()
    tg.expand()
    tg.setHeaderColor('#090d1b')
    tg.setBackgroundColor('#080c18')
  }, [])
}

export default function App() {
  useTelegram()
  const [tab, setTab] = useState('Providers')
  const [provider, setProvider] = useState('OpenAI')
  const [open, setOpen] = useState(true)
  const [name, setName] = useState('Provider')
  const [apiKey, setApiKey] = useState('sk-')
  const [priority, setPriority] = useState(1)
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('providers') || '[]') } catch { return [] }
  })

  const telegramName = useMemo(() => {
    const user = window.Telegram?.WebApp?.initDataUnsafe?.user
    return user?.first_name ? `${user.first_name}${user.last_name ? ' ' + user.last_name : ''}` : 'Kaoruko Waguri'
  }, [])

  const saveProvider = () => {
    const item = { provider, name, apiKey, priority, createdAt: new Date().toISOString() }
    const next = [item, ...saved].slice(0, 20)
    setSaved(next)
    localStorage.setItem('providers', JSON.stringify(next))
    window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred?.('success')
  }

  return (
    <div className="app-shell">
      <div className="orb orb-a" />
      <div className="orb orb-b" />

      <header className="topbar">
        <div className="brand">
          <span className="robot"><Bot size={24} /></span>
          <div>
            <div className="brand-row">
              <h1>9Router</h1>
              <span className="online-dot" />
              <span className="online-text">Online</span>
            </div>
            <p className="user-name">{telegramName} mini app</p>
          </div>
        </div>
        <button className="round-btn" aria-label="refresh"><RefreshCw size={22} /></button>
      </header>

      <nav className="tabs">
        {nav.map(({ label, icon: Icon }) => (
          <button key={label} onClick={() => setTab(label)} className={`tab ${tab === label ? 'active' : ''}`}>
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <main className="content">
        <div className="section-title">
          <div className="section-left">
            <Plug size={23} />
            <h2>Providers (29)</h2>
          </div>
          <button className="cancel">Cancel</button>
        </div>

        <section className="card form-card">
          <div className="segmented">
            <button className="selected">Single</button>
            <button>Bulk Add</button>
          </div>

          <label>Provider</label>
          <button className="select-box" onClick={() => setOpen(!open)}>
            <span>{provider}</span>
            <ChevronDown size={18} />
          </button>

          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Provider name" />

          <label>API Key</label>
          <div className="key-row">
            <input value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="sk-..." />
            <button>Check</button>
          </div>

          <label>Priority</label>
          <input type="number" min="1" value={priority} onChange={e => setPriority(e.target.value)} />

          <button className="primary" onClick={saveProvider}>Save Provider</button>
        </section>

        {open && (
          <div className="dropdown-wrap" onClick={() => setOpen(false)}>
            <div className="provider-menu" onClick={(e) => e.stopPropagation()}>
              {providers.map((item) => (
                <button
                  key={item}
                  className="provider-option"
                  onClick={() => { setProvider(item); setOpen(false) }}
                >
                  <span className="check-slot">{item === provider && <Check size={25} />}</span>
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <section className="compat">
          <h3>Custom Compatibility</h3>
          <p>No custom compatibility needed for OpenAI/Anthropic compatible providers.</p>
        </section>

        <section className="oauth-card">
          <div className="cloud"><Cloud size={20} /></div>
          <div>
            <b>Cloudflare</b>
            <p><CircleDot size={14} /> 1 Connected</p>
          </div>
          <ShieldCheck size={22} />
        </section>

        <section className="saved-list">
          {saved.slice(0, 3).map((item, idx) => (
            <div className="saved" key={idx}>
              <b>{item.provider}</b>
              <span>Priority {item.priority}</span>
            </div>
          ))}
        </section>
      </main>

      <footer className="bottom-nav">
        {bottomNav.map(({ label, icon: Icon, active }) => (
          <button key={label} className={active ? 'active' : ''}>
            <Icon size={23} />
            <span>{label}</span>
          </button>
        ))}
      </footer>
    </div>
  )
}
