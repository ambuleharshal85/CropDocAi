import BackButton from "../components/BackButton";

export default function GrowthAnalysisPage({ navigateTo }) {
  return (
    <div>
      <BackButton onClick={() => navigateTo("home")} />
      <div className="p-6">
        <h2 className="text-3xl font-bold text-green-800">Growth Analysis</h2>
        <p className="mt-4 text-gray-600">Analyze the growth and yield patterns of your crops.</p>
      </div>
    </div>
  );
}
