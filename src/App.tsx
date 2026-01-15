import { useEffect, useState } from "react";

const API_URL =
  "https://script.google.com/macros/s/AKfycby1uLYVXpgc69pCTU1gn751dEZ6DNsK3IJgeWKXGxt3dmLiyd8tSN0gD_6p9gdv1HbUIw/exec";

type Lifter = {
  Place?: number;
  "Weight Class"?: string | number;
  "Lifter Name"?: string;
  "Lifter #"?: string | number;
  "Best Squat"?: number;
  "Best Bench"?: number;
  "Best DL"?: number;
  Total?: number;
  "Body Weight"?: number;
};

export default function App() {
  const [data, setData] = useState<Lifter[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = () => {
      fetch(API_URL)
        .then((res) => res.json())
        .then((json) => {
          console.log("API RESPONSE:", json);
          const rows = json.Leaderboard || [];

          const clean = rows.filter((r: any) => r["Lifter Name"] && r.Total);

          setData(clean);
        })
        .catch((err) => setError(err.toString()));
    };

    load(); // initial fetch
    const interval = setInterval(load, 10000); // every 10 seconds

    return () => clearInterval(interval);
  }, []);

  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!data.length) return <div>Loading leaderboard…</div>;

  // Group by weight class
  const grouped = data.reduce<Record<string, Lifter[]>>((acc, row) => {
    const key = String(row["Weight Class"] || "Unknown");
    acc[key] ||= [];
    acc[key].push(row);
    return acc;
  }, {});

  return (
    <div style={{ padding: 20 }}>
      <h1>Powerlifting Leaderboard</h1>

      {Object.entries(grouped).map(([weight, lifters]) => (
        <div key={weight} style={{ marginBottom: 40 }}>
          <h2>Weight Class: {weight}</h2>

          <table
            width="100%"
            cellPadding={6}
            style={{ borderCollapse: "collapse" }}
          >
            <thead>
              <tr style={{ background: "#eee" }}>
                <th>Place</th>
                <th>Name</th>
                <th>#</th>
                <th>Squat</th>
                <th>Bench</th>
                <th>DL</th>
                <th>Total</th>
                <th>BW</th>
              </tr>
            </thead>
            <tbody>
              {lifters.map((l, i) => (
                <tr key={i}>
                  <td>{l.Place || ""}</td>
                  <td>{l["Lifter Name"]}</td>
                  <td>{l["Lifter #"]}</td>
                  <td>{l["Best Squat"]}</td>
                  <td>{l["Best Bench"]}</td>
                  <td>{l["Best DL"]}</td>
                  <td style={{ fontWeight: "bold" }}>{l.Total}</td>
                  <td>{l["Body Weight"]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
