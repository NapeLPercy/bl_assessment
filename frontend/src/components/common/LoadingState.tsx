import Spinner from "./Spinner";
export default function LoadingState({ title, message }) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <Spinner />
      <h2 className="mb-6 text-lg font-semibold text-[#323232]">{title}</h2>

      <p className="text-gray-500">{message}</p>
    </section>
  );
}
