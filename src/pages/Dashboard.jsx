import { useState } from "react";

function Dashboard() {
  const [material, setMaterial] = useState("");
  const [result, setResult] = useState(null);

  // Static validated data
  const materialPrices = {
  "Cement": { price: 420, unit: "per bag", confidence: "High", dataPoints: 25 },
  "Laterite Stone": { price: 35, unit: "per piece", confidence: "Medium", dataPoints: 12 },
  "Red Stone": { price: 40, unit: "per piece", confidence: "Medium", dataPoints: 10 },
  "Bricks": { price: 8, unit: "per brick", confidence: "High", dataPoints: 30 },
  "Blocks": { price: 55, unit: "per block", confidence: "Medium", dataPoints: 15 },
  "Steel Rod – 40mm": { price: 65, unit: "per kg", confidence: "High", dataPoints: 22 },
  "Steel Rod – 60mm": { price: 68, unit: "per kg", confidence: "High", dataPoints: 20 },
  "Sand": { price: 3500, unit: "per ton", confidence: "High", dataPoints: 28 },
  "Wall Putty": { price: 900, unit: "per bag", confidence: "Medium", dataPoints: 14 },
  "Paint": { price: 1200, unit: "per bucket", confidence: "Medium", dataPoints: 18 },
  "Primer": { price: 850, unit: "per bucket", confidence: "Medium", dataPoints: 11 },
  "Tiles": { price: 45, unit: "per sq ft", confidence: "High", dataPoints: 26 },
  "Steel Door": { price: 7500, unit: "per door", confidence: "Medium", dataPoints: 9 },
  "Wood Door": { price: 9500, unit: "per door", confidence: "Medium", dataPoints: 8 },
  "Aluminium Window": { price: 450, unit: "per sq ft", confidence: "Medium", dataPoints: 13 },
  "Granite": { price: 120, unit: "per sq ft", confidence: "High", dataPoints: 17 },
  "Laminate": { price: 85, unit: "per sq ft", confidence: "Medium", dataPoints: 12 },
  "Plywood": { price: 95, unit: "per sq ft", confidence: "High", dataPoints: 19 },
  "Glass": { price: 60, unit: "per sq ft", confidence: "Medium", dataPoints: 10 },
  "Hinges": { price: 120, unit: "per set", confidence: "Medium", dataPoints: 7 },
  "Locks": { price: 450, unit: "per piece", confidence: "High", dataPoints: 14 },
  "Handles": { price: 250, unit: "per set", confidence: "Medium", dataPoints: 9 },
  "Plumbing Fittings": { price: 1500, unit: "per set", confidence: "Medium", dataPoints: 11 },
  "Diverter – Single Valve": { price: 1800, unit: "per piece", confidence: "Medium", dataPoints: 6 },
  "Single Lever Diverter": { price: 2200, unit: "per piece", confidence: "Medium", dataPoints: 5 },
  "Binding Wire": { price: 90, unit: "per kg", confidence: "High", dataPoints: 16 },
  "Nails": { price: 70, unit: "per kg", confidence: "High", dataPoints: 18 },
  "Health Faucet": { price: 750, unit: "per piece", confidence: "Medium", dataPoints: 8 },
  "Angle Cock": { price: 300, unit: "per piece", confidence: "Medium", dataPoints: 9 },
  "Shower": { price: 1200, unit: "per piece", confidence: "Medium", dataPoints: 10 },
  "Sink Tap": { price: 950, unit: "per piece", confidence: "Medium", dataPoints: 12 }
};

  const handleGetPrice = () => {
    if (materialPrices[material]) {
      setResult(materialPrices[material]);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Material Price Dashboard</h2>

      {/* Material Dropdown */}
      <div style={{ marginTop: "20px" }}>
        <label>Select Material: </label>
        <select
  value={material}
  onChange={(e) => setMaterial(e.target.value)}
>
  <option value="">--Select Material--</option>
  {Object.keys(materialPrices).map((item) => (
    <option key={item} value={item}>
      {item}
    </option>
  ))}
</select>
      </div>

      {/* Get Price Button */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={handleGetPrice}
          style={{
            padding: "8px 15px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Get Price
        </button>
      </div>

      {/* Display Section */}
      {result && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #1b2dcf",
            borderRadius: "8px",
            backgroundColor: "#2217b1",
            width: "300px",
          }}
        >
          <h3>Benchmark Price</h3>
          <p><strong>₹ {result.price}</strong></p>
          <p>Unit: {result.unit}</p>
          <p>Confidence: {result.confidence}</p>
          <p>Data Points: {result.dataPoints}</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;