import BackButton from "../components/BackButton";

export default function IrrigationPage({ navigateTo }) {
  return (
    <div>
      <BackButton onClick={() => navigateTo("home")} />
      <div className="p-6">
        <h2 className="text-3xl font-bold text-green-800">Irrigation Guide</h2>
        <p className="mt-4 text-gray-600">Get tips on efficient water usage for your crops.</p>
      </div>
    </div>
  );
}
