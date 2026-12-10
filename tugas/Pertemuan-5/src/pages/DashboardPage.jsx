import Card from "../components/molecules/Card";

function DashboardPage() {
  return (
    <Card title="Dashboard">
      <p className="text-sm text-gray-600">
        Selamat datang di halaman admin. Buka menu Mahasiswa untuk mengelola
        data mahasiswa.
      </p>
    </Card>
  );
}

export default DashboardPage;
