import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import Header from './components/layout/Header';
import FilterBar from './components/layout/FilterBar';
import DashboardGrid from './components/layout/DashboardGrid';

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="min-h-screen bg-bg-primary text-text-primary">
          <Header />

          <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <h1 className="mb-6 font-display text-2xl font-semibold text-text-primary">
              Analytics Overview
            </h1>
            <FilterBar />
            <DashboardGrid />
          </main>
        </div>
      </DataProvider>
    </ThemeProvider>
  );
}
