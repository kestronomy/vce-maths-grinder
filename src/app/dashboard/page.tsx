// app/dashboard/page.tsx
import CourseCastle from "./components/CourseCastle";

export default function DashboardPage() {
  return (
    <main className="p-6">
      <h1 className="text-5xl font-extrabold text-white mb-6">My Journeys</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <CourseCastle
          title="Maths Methods 1-4"
          href="/courses/methods-1-4"
          progress={25}
          mastery="Novice"
          proficiency="Amateur"
          ranking="Unranked"
        />
        <CourseCastle
          title="Maths Specialist 1&2"
          href="/courses/specialist-1-2"
          progress={60}
          mastery="Adept"
          proficiency="Skilled"
          ranking="Bronze"
        />
        <CourseCastle
          title="Maths Specialist 3&4"
          href="/courses/specialist-3-4"
          progress={90}
          mastery="Master"
          proficiency="Expert"
          ranking="Gold"
        />
      </div>
    </main>
  );
}
