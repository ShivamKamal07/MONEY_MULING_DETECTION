import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    setData(result);

    console.log(result);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>CSV Upload</h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={handleUpload}>Upload</button>

      {data && (
        <div>
          <h3>Parsed Data:</h3>
          <pre>{JSON.stringify(data.raw, null, 2)}</pre>

          <h3>Nodes:</h3>
          <pre>{JSON.stringify(data.nodes, null, 2)}</pre>

          <h3>Edges:</h3>
          <pre>{JSON.stringify(data.edges, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;