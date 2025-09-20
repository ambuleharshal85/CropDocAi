import BackButton from "../components/BackButton";

export default function FertilizerPage({ navigateTo }) {
  return (
    <div>
      <BackButton onClick={() => navigateTo("home")} />
      <div className="p-6">
        <h2 className="text-3xl font-bold text-green-800">Fertilizer Guide</h2>
        <p className="mt-4 text-gray-600">Find the best fertilizer practices for your crops here.</p>
      </div>
    </div>
  );
}
