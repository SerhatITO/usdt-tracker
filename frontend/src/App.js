import React, { useEffect, useState } from "react";
import { requestForToken } from "./FirebaseMessaging";

function App() {
  const [token, setToken] = useState(null);
  const [status, setStatus] = useState("Token alınıyor...");

  useEffect(() => {
    requestForToken().then((t) => {
      if (t) {
        setToken(t);
        setStatus("✅ Token alındı ve backend'e gönderildi");
      } else {
        setStatus("❌ Token alınamadı");
      }
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>USDT Tracker</h1>
      <p>{status}</p>
      {token && <p style={{ wordBreak: "break-all" }}>{token}</p>}
    </div>
  );
}

export default App;
