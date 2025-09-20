// Mock Gemini API integration
export async function analyzeCropImage(imageUrl) {
  // You would call the real Gemini API here
  // This is mock data for testing
  return {
    plant_name: "Tomato",
    is_healthy: false,
    disease_info: {
      disease_name: "Leaf Spot",
      confidence_percent: 92,
      description: "A fungal disease causing dark spots on leaves.",
      causes: "High humidity, poor air circulation.",
      treatments: {
        organic: "Use neem oil spray twice weekly.",
        chemical: "Apply copper-based fungicide.",
        preventative: "Ensure proper spacing and airflow."
      }
    }
  };
}
