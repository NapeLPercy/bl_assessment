import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Loading from "@/components/common/Loader";
import { useGroup } from "@/hooks/useGroups";

export default function LandingPage() {
  const {
    data: group,
    isLoading,
    error,
    refetch,
  } = useGroup();

  if (isLoading) {
    return <Loading />;
  }
  

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F8F8] px-6">
      <section className="w-full max-w-lg rounded-xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-semibold text-[#323232]">
          Study Group Dashboard
        </h1>

        <p className="mt-3 text-[#666666]">
          Manage students, activities, performance, and group insights.
        </p>

        {error ? (
          <>
            <p className="mt-6 rounded-lg bg-amber-50 p-4 text-sm text-amber-700">
              No seeded study group could be found.
              <br />
              If you're using your own database, append your study group's UUID
              to the URL manually.
            </p>

            <div className="mt-6 flex justify-center">
              <Button onClick={() => refetch()}>
                Retry
              </Button>
            </div>
          </>
        ) : (
          <Link
            to={`/groups/${group.id}`}
            className="mt-6 inline-flex rounded-xl bg-[#A855F8] px-6 py-3 font-medium text-white transition hover:opacity-90"
          >
            View Dashboard
          </Link>
        )}
      </section>
    </main>
  );
}