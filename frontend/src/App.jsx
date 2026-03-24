import Dashboard from './components/Dashboard';
import InterventionController from './components/InterventionController';
import { useNirthuUsage } from './hooks/useNirthuUsage';

const App = () => {
  const { status, loading, error, usagePercentage, resetDaily } = useNirthuUsage();

  if (loading) {
    return <p>Loading usage status...</p>;
  }

  return (
    <main>
      {error && <p role="alert">Error: {error}</p>}

      <Dashboard
        usageMinutes={status.usageMinutes}
        dailyLimitMinutes={status.config.dailyLimitMinutes}
        points={status.points}
        dailyPoints={status.config.dailyPoints}
        usagePercentage={usagePercentage}
      />

      <button type="button" onClick={resetDaily}>
        Reset Usage
      </button>

      <InterventionController
        grayscaleAndMuteActive={status.grayscaleAndMuteActive}
        lockActive={status.lockActive}
      />

      <section>
        <p>Scroll in this area to simulate usage tracking.</p>
        <div className="scroll-area">
          {Array.from({ length: 80 }).map((_, index) => (
            <p key={index}>Tracked content row {index + 1}</p>
          ))}
        </div>
      </section>
    </main>
  );
};

export default App;
