
export default function ErrorState({ title, message,onRetry }) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold text-[#323232]">{title}</h2>

      <p className="text-red-600">{message}</p>

      <button
        onClick={onRetry}
        className="mt-4 rounded-xl bg-brand-purple px-4 py-2 text-white"
      >
        Retry
      </button>
    </section>
  );
}
