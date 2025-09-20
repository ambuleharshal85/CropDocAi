export default function AnalysisResult({ data }) {
  const InfoCard = ({ title, content }) => (
    <div>
      <h5 className="font-bold text-lg mb-1 text-gray-700">{title}</h5>
      <p className="bg-gray-100 p-3 rounded-md text-gray-600">{content}</p>
    </div>
  );

  const TreatmentCard = ({ type, suggestion, icon }) => (
    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
      <p className="font-bold mb-1">
        <i className={`${icon} mr-2`}></i>
        {type}
      </p>
      <p className="text-sm text-gray-600">{suggestion}</p>
    </div>
  );

  return (
    <div className="space-y-4 animate-fade-in">
      <h4 className="text-2xl font-bold text-gray-800">{data.plant_name}</h4>
      {data.is_healthy ? (
        <div className="p-4 bg-green-100 border-l-4 border-green-500 text-green-800 rounded-r-lg">
          <p className="font-bold text-xl">
            <i className="fas fa-check-circle mr-2"></i>Appears Healthy!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 rounded-r-lg">
            <p className="font-bold text-xl">
              <i className="fas fa-exclamation-triangle mr-2"></i>
              {data.disease_info.disease_name}
            </p>
            <p className="font-semibold">Confidence: {data.disease_info.confidence_percent}%</p>
          </div>
          <InfoCard title="Description" content={data.disease_info.description} />
          <InfoCard title="Potential Causes" content={data.disease_info.causes} />
          <div>
            <h5 className="font-bold text-lg mb-2 text-gray-700">Treatment Suggestions</h5>
            <div className="space-y-3">
              <TreatmentCard type="Organic" suggestion={data.disease_info.treatments.organic} icon="fas fa-leaf text-green-600" />
              <TreatmentCard type="Chemical" suggestion={data.disease_info.treatments.chemical} icon="fas fa-flask text-blue-600" />
              <TreatmentCard type="Preventative" suggestion={data.disease_info.treatments.preventative} icon="fas fa-shield-alt text-gray-600" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
