import SpinPanel from "../components/spin/SpinPanel";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl font-bold mb-2 text-center">
        🎣 Quay vị trí chỗ ngồi
      </h1>

      <p className="text-gray-600 mb-8 text-center">
        Fishing Event – Quay ngẫu nhiên & lưu kết quả
      </p>

      <SpinPanel />
    </main>
  );
}
