// <!-- 
// <!DOCTYPE html>
// <html>
// <head>
//     <title>API Tester Dashboard</title>
//     <link rel="stylesheet" href="style.css">
// </head>
// <style>
// body {
//     background-color: #f2f2f2;
// }


// .container {
//     /* width: 80%; */
//     margin: 30px auto;
//     background-color: white;
//     padding: 20px;
//     border: 1px #ccc;
// }

// h1 {
//     text-align: center;
// }

// label {
//     margin-right: 10px;
// }

// select {
//     padding: 8px;
// }

// input {
//     /* width: 50%; */
//     padding: 8px;
// }

// button {
//     padding: 9px 20px;
//     margin-left: 10px;
//     background-color: rgb(114, 114, 228);
//     color: white;
//     border: none;
// }

// textarea {
//     width: 100%;
//     height: 150px;
//     margin-top: 10px;
// }

// .status {
//     border: 1px solid #ccc;
//     padding: 15px;
//     background-color: #eee;
// }

// .response {
//     border: 1px solid #ccc;
//     padding: 15px;
//     min-height: 150px;
//     background-color: #eee;
// }

// </style>
// <body>
//     <div class="container">
//         <h1>API Tester Dashboard</h1>
//         <h5>Method:</h5>
//         <select>
//             <option>GET</option>
//             <option>POST</option>
//             <option>PUT</option>
//             <option>PATCH</option>
//             <option>DELETE</option>
//         </select>
//         <h5>URL:</h5>
//         <input type="text" placeholder="Enter API URL">
//         <button>Send</button>
//         <br><br>
//         <h5>Request Body:</h5>
//         <textarea
//             placeholder="Enter your text..."
//         ></textarea>
//         <h2>Response</h2>
//         <div class="response">
//             Response will appear here...
//         </div>
//     </div>
// </body>
// </html> -->
import { useState } from "react";
import "./ApiTester.css";
function ApiTester() {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState("");
  const [status, setStatus] = useState("--");
  const [loading, setLoading] = useState(false);

  const sendRequest = async () => {
    if (!url.trim()) {
      setResponse("Please enter a URL.");
      return;
    }

try {
  new URL(url);
} catch {
  setStatus("Error");
  setResponse("Please enter a valid URL.");
  return;
}
    setLoading(true);
    setResponse("");
    setStatus("--");

    try {
      const options = {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
      };

      // Body is not normally sent with GET/DELETE
      if (method !== "GET" && method !== "DELETE" && body.trim()) {
        options.body = body;
      }

      const res = await fetch(url, options);

      setStatus(res.status);

      const text = await res.text();

      try {
        // Format JSON response
        const json = JSON.parse(text);
        setResponse(JSON.stringify(json, null, 2));
      } catch {
        // If response isn't JSON
        setResponse(text);
      }
    } catch (error) {
      setStatus("Error");
      setResponse(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="api-tester">
      {/* Header */}
      <div className="api-header">
        <h1>API Tester Dashboard</h1>
        <p>Test APIs, explore responses, and debug with ease.</p>
      </div>

      {/* Request Section */}
      <div className="request-section">
        <div className="request-row">

          {/* Method */}
          <div className="method-box">
            <label>Method</label>

            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="PATCH">PATCH</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>

          {/* URL */}
          <div className="url-box">
            <label>URL</label>

            <input
              type="text"
              placeholder="https://api.example.com/endpoint"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          {/* Send */}
          <button
            className="send-btn"
            onClick={sendRequest}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send"}
          </button>

        </div>

        {/* Request Body */}
        <div className="body-section">
          <label>Request Body (JSON/Text)</label>

          <textarea
            placeholder={`{
  "key": "value"
}`}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
      </div>

      {/* Response Section */}
      <div className="response-section">

        <div className="response-header">
          <h2>Response</h2>

          <div className="response-info">
            <span>
              <strong>Status:</strong> {status}
            </span>

            <button
              onClick={() => navigator.clipboard.writeText(response)}
              disabled={!response}
            >
              Copy Response
            </button>
          </div>
        </div>

        <pre className="response-box">
          {response || "Response will appear here..."}
        </pre>

      </div>
    </div>
  );
}

export default ApiTester;

