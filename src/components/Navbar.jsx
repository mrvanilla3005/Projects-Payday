import { NavLink } from 'react-router-dom'
import { Layers, BarChart2, ShoppingBag, Plus, PanelLeftClose, PanelLeftOpen, LogOut, Tag, Brain } from 'lucide-react'
import { useAuth } from '../lib/auth.jsx'

const links = [
  { to: '/projekty',       label: 'Projekty',       short: 'Projekty',  icon: Layers },
  { to: '/vyrovnani',      label: 'Vyrovnání',      short: 'Vyrovnání', icon: BarChart2 },
  { to: '/prodej',         label: 'Prodej',         short: 'Prodej',    icon: ShoppingBag },
  { to: '/amazon-poukazy', label: 'Amazon poukazy', short: 'Poukazy',   icon: Tag },
  { to: '/myslenky',       label: 'Myšlenky',       short: 'Myšlenky',  icon: Brain },
  { to: '/pridat',         label: 'Přidat',         short: 'Přidat',    icon: Plus },
]

export default function Navbar({ isOpen, onToggle }) {
  const { signOut } = useAuth()

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
      isActive ? 'bg-accent/10 text-accent font-medium' : 'text-muted hover:text-white hover:bg-white/5'
    }`

  const tabClass = ({ isActive }) =>
    `flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 min-w-0 transition-colors ${
      isActive ? 'text-accent' : 'text-muted'
    }`

  return (
    <>
      {/* Desktop: boční panel */}
      <button
        onClick={onToggle}
        title={isOpen ? 'Skrýt lištu' : 'Zobrazit lištu'}
        className={`hidden md:flex fixed top-4 z-50 items-center justify-center w-11 h-11 bg-surface border border-border rounded-lg text-muted hover:text-white active:scale-95 transition-all duration-200 ${
          isOpen ? 'left-[204px]' : 'left-4'
        }`}
      >
        {isOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
      </button>

      {isOpen && (
        <aside className="hidden md:flex fixed left-0 top-0 h-full w-56 bg-surface border-r border-border flex-col z-40">
          <div className="px-6 py-5 border-b border-border">
            <span className="text-accent font-mono font-bold text-xl tracking-tight">SYS</span>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={linkClass}>
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="px-3 py-3 border-t border-border">
            <button
              onClick={signOut}
              className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-muted hover:text-white hover:bg-white/5 transition-all"
            >
              <LogOut size={14} />
              Odhlásit se
            </button>
          </div>
        </aside>
      )}

      {/* Mobil: spodní lišta, vždy viditelná, žádné otevírání */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-border flex items-stretch"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {links.map(({ to, short, icon: Icon }) => (
          <NavLink key={to} to={to} className={tabClass}>
            <Icon size={19} />
            <span className="text-[9px] font-medium leading-none truncate max-w-full px-0.5">{short}</span>
          </NavLink>
        ))}
        <button
          onClick={signOut}
          className="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 min-w-0 text-muted transition-colors"
        >
          <LogOut size={19} />
          <span className="text-[9px] font-medium leading-none">Odhlásit</span>
        </button>
      </nav>
    </>
  )
}
