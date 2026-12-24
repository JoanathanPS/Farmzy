"use client";

export default function MarketError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="grid justify-items-start gap-5">
      <h1 className="title">The market didn’t load.</h1>
      <p className="text-xl">The database didn’t answer. Your orders are safe.</p>
      <button type="button" className="btn btn-solid" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
