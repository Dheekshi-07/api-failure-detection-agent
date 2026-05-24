import { useState } from "react";
import axios from "axios";

function App() {

  const [logs, setLogs] = useState("");
  const [results, setResults] = useState([]);

  const analyzeLogs = async () => {

    const response = await axios.post(
      "http://127.0.0.1:5000/analyze",
      { logs }
    );

    setResults(response.data);
  };

  return (

    <div style={{
      backgroundColor: "#0f172a",
      minHeight: "100vh",
      color: "white",
      padding: "30px",
      fontFamily: "Arial"
    }}>

      <h1 style={{
        textAlign: "center",
        marginBottom: "30px"
      }}>
        API Failure Detection Agent
      </h1>

      <div style={{
        display: "flex",
        justifyContent: "center"
      }}>

        <textarea
          rows="10"
          cols="90"
          placeholder="Paste API logs here..."
          onChange={(e) => setLogs(e.target.value)}
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "none",
            fontSize: "15px"
          }}
        />

      </div>

      <div style={{
        textAlign: "center",
        marginTop: "20px"
      }}>

        <button
          onClick={analyzeLogs}
          style={{
            padding: "12px 25px",
            borderRadius: "10px",
            border: "none",
            backgroundColor: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Analyze Logs
        </button>

      </div>

      <h2 style={{
        marginTop: "40px"
      }}>
        Detected Issues
      </h2>

      {results.map((item, index) => (

        <div
          key={index}
          style={{
            backgroundColor: "#1e293b",
            padding: "20px",
            marginTop: "15px",
            borderRadius: "12px",
            borderLeft:
              item.severity === "Critical"
              ? "6px solid red"
              : "6px solid orange"
          }}
        >

          <p><b>Log:</b> {item.log}</p>

          <p><b>Issue:</b> {item.issue}</p>

          <p><b>Reason:</b> {item.reason}</p>

          <p><b>Fix:</b> {item.fix}</p>

          <p>
            <b>Severity:</b>
            {" "}
            {item.severity}
          </p>

        </div>
      ))}

    </div>
  );
}

export default App;