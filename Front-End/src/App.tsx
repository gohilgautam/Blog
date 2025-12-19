
import { Outlet } from 'react-router'

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(16,185,129,0.08),transparent_35%),radial-gradient(circle_at_85%_0%,rgba(6,182,212,0.08),transparent_35%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent"
      />

      <div className="relative z-10 flex min-h-screen flex-col">

        <main className="flex-1">
          <Outlet />
        </main>

      </div>
    </div>
  )
}
