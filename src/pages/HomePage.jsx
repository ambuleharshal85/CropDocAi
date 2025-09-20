export default function HomePage({ navigateTo }) {
  const ActionButton = ({ icon, text, onClick }) => (
    <button
      onClick={onClick}
      className="bg-gradient-to-br from-green-600 to-green-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3 text-lg"
    >
      <i className={icon}></i>
      <span>{text}</span>
    </button>
  );

  return (
    <div>
      <section
        className="relative bg-cover bg-center h-80 flex justify-center items-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800')" }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-center">
          <h2 className="text-5xl font-extrabold tracking-tight">Welcome to CropDocAI</h2>
          <p className="mt-4 text-xl">Your AI-powered assistant for healthy crops</p>
        </div>
      </section>
      <section className="py-16 text-center">
        <h3 className="text-4xl font-bold mb-8 text-green-800">Choose an Action</h3>
        <div className="flex justify-center flex-wrap gap-6 px-4">
          <ActionButton icon="fas fa-seedling" text="Scan Crop" onClick={() => navigateTo("scan")} />
          <ActionButton icon="fas fa-book-open" text="Crop Information" onClick={() => navigateTo("info")} />
          <ActionButton icon="fas fa-flask" text="Fertilizer Guide" onClick={() => navigateTo("fertilizers")} />
          <ActionButton icon="fas fa-chart-line" text="Growth Analysis" onClick={() => navigateTo("growth")} />
          <ActionButton icon="fas fa-tint" text="Irrigation Guide" onClick={() => navigateTo("irrigation")} />
        </div>
      </section>
    </div>
  );
}
