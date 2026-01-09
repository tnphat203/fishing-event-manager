"use client";

import { useState } from "react";
import SpinWheel from "./SpinWheel";
import SpinButton from "./SpinButton";

const SEATS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function SpinPanel() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResult(null);

    const index = Math.floor(Math.random() * SEATS.length);
    const slice = 360 / SEATS.length;

    setRotation((prev) => {
      const currentAngle = prev % 360;
      const targetAngle = -(index * slice + slice / 2);

      const delta = 360 * 5 + ((targetAngle - currentAngle + 360) % 360);

      return prev + delta;
    });

    setTimeout(() => {
      setResult(SEATS[index]);
      setIsSpinning(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <SpinWheel items={SEATS} rotation={rotation} />

      <SpinButton isSpinning={isSpinning} onSpin={handleSpin} />

      {result && (
        <div className="text-lg font-semibold text-green-700">
          🎉 Kết quả: <span className="text-2xl">{result}</span>
        </div>
      )}
    </div>
  );
}
