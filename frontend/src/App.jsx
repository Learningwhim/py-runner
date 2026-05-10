import { useState } from "react";
import Editor from "@monaco-editor/react";
import "./App.css";

function App() {
  const [code, setCode] = useState(`print("Hello Empower")`);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const runCode = async () => {
    try {
      setLoading(true);
      setOutput("");

      const response = await fetch("http://localhost:3000/runpy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (data.success) {
        setOutput(data.output);
      } else {
        setOutput(data.error);
      }
    } catch (error) {
      setOutput("Something went wrong");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>Py Runner Assignment</h1>

      <Editor
        height="400px"
        defaultLanguage="python"
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value)}
      />

      <button
        onClick={runCode}
        disabled={loading}
        className="run-button"
      >
        {loading ? "Running..." : "Run Code"}
      </button>

      <div className="output-container">
        <h2>Output</h2>

        <pre className="output-text">
          {output || "No output yet"}
        </pre>
      </div>
    </div>
  );
}

export default App;