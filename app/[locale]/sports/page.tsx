export default function SportsPage() {
  return (
    <div className="w-full h-full min-h-screen">
      <iframe
        src="https://demo.betby.com/sportsbook/classic/"
        style={{width: '100%', height: 'calc(100vh - 120px)', border: 'none'}}
        allowFullScreen
        title="Betby Sportsbook Demo"
      />
    </div>
  );
} 