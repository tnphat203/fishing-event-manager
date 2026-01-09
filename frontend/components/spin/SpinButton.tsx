"use client";

type Props = {
  isSpinning: boolean;
  onSpin: () => void;
};

export default function SpinButton({ isSpinning, onSpin }: Props) {
  return (
    <button
      onClick={onSpin}
      disabled={isSpinning}
      className="
        px-10 py-6 rounded-xl text-xl font-semibold text-white
        bg-blue-600 hover:bg-blue-700
        disabled:opacity-50 disabled:cursor-not-allowed
        transition
      "
    >
      {isSpinning ? "🎯 Đang quay..." : "🎲 QUAY NGAY"}
    </button>
  );
}
