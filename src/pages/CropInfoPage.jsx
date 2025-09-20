import BackButton from "../components/BackButton";

export default function CropInfoPage({ navigateTo }) {
  return (
    <div>
      <BackButton onClick={() => navigateTo("home")} />
      <div className="p-6">
        <h2 className="text-3xl font-bold text-green-800">Crop Information</h2>
        <p className="mt-4 text-gray-600">Browse detailed information about different crops and their care.</p>
      </div>
    </div>
  );
}
