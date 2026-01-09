type Props = {
  result: string | null;
};

export default function SpinResult({ result }: Props) {
  if (!result) return null;

  return (
    <div className="mt-6 p-6 rounded-xl bg-green-50 border border-green-200">
      <p className="text-lg font-semibold text-green-700">
        🎉 Kết quả quay của bạn
      </p>
      <p className="mt-2 text-2xl font-bold text-green-800">🪑 {result}</p>
    </div>
  );
}
