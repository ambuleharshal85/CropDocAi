export default function BackButton({ onClick }) {
  return (
    <button onClick={onClick} className="m-4 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
      ← Back
    </button>
  );
}
