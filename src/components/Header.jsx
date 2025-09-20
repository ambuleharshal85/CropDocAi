export default function Header({ user, onProfileClick, onAuthClick }) {
  return (
    <header className="bg-green-700 text-white py-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-2xl font-bold">🌱 CropDocAI</h1>
        <div className="space-x-4">
          {user ? (
            <button onClick={onProfileClick} className="px-4 py-2 bg-white text-green-700 rounded-lg hover:bg-gray-200">
              Profile
            </button>
          ) : (
            <button onClick={onAuthClick} className="px-4 py-2 bg-white text-green-700 rounded-lg hover:bg-gray-200">
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
