import { useState } from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import { analyzeCropImage } from "../api/gemini";

import BackButton from "../components/BackButton";
import AnalysisResult from "../ui/AnalysisResult";

export default function ScanCropPage({ navigateTo }) {
  const [image, setImage] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const handleScan = async () => {
    if (!image) return;
    setLoading(true);

    try {
      const result = await analyzeCropImage(image);
      setAnalysis(result);

      const user = auth.currentUser;
      if (user) {
        await setDoc(
          doc(db, "scans", `${user.uid}_${Date.now()}`),
          {
            userId: user.uid,
            imageUrl: image,
            analysis: result,
            timestamp: serverTimestamp(),
          }
        );
      }
    } catch (err) {
      console.error("Error analyzing image:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BackButton onClick={() => navigateTo("home")} />

      <div className="flex flex-col items-center p-6">
        <h3 className="text-3xl font-bold mb-6 text-green-800">Scan Your Crop</h3>

        <label className="w-64 h-64 flex items-center justify-center border-2 border-dashed border-green-400 rounded-lg cursor-pointer hover:bg-green-50 transition">
          {image ? (
            <img src={image} alt="Uploaded crop" className="object-cover w-full h-full rounded-lg" />
          ) : (
            <span className="text-gray-500">Click to Upload Image</span>
          )}
          <input type="file" className="hidden" onChange={handleImageUpload} />
        </label>

        <button
          onClick={handleScan}
          disabled={!image || loading}
          className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Scan Crop"}
        </button>

        <div className="mt-6 w-full max-w-lg">
          {analysis && <AnalysisResult data={analysis} />}
        </div>
      </div>
    </div>
  );
}
