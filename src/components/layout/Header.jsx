import ThemeToggle from '../ui/ThemeToggle';

export default function Header() {
  return (
    <header className="border-b border-border-c bg-bg-elevated">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="text-2xl">📊</span>
          <span className="font-display text-xl font-semibold text-text-primary">Pulse</span>
        </div>
        <nav aria-label="Dashboard actions">
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
