export default function AuthModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl font-bold mb-4">Sign In Required</h2>
        <p className="mb-4">Please sign in to access this feature.</p>
        <button onClick={onClose} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          Close
        </button>
      </div>
    </div>
  );
}
