import Button from "../atoms/Button";

// Menampilkan status loading atau error saat data diambil dari API
function DataState({ loading, error, onRetry, children }) {
  if (loading) {
    return <div className="px-6 py-12 text-center text-sm text-ink-500">Memuat data...</div>;
  }

  if (error) {
    return (
      <div className="px-6 py-12 text-center">
        <p className="text-sm text-brick-600 mb-3">{error}</p>
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Coba lagi
        </Button>
      </div>
    );
  }

  return children;
}

export default DataState;
