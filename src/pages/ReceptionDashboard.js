// // import { useEffect, useState } from "react";
// // import API from "../services/api";
// // import "../styles/Dashboard.css";

// // export default function ReceptionDashboard() {
// //   const [queue, setQueue] = useState([]);

// //   const load = async () => {
// //     const res = await API.get("/queue?date=2026-03-17");
// //     setQueue(res.data);
// //   };

// //   useEffect(() => {
// //     load();
// //   }, []);

// //   const update = async (id, status) => {
// //     await API.patch(`/queue/${id}`, { status });
// //     load();
// //   };

// //   return (
// //     <div className="container">
// //       <h2>Reception</h2>

// //       {queue.map((q) => (
// //         <div className="card" key={q.id}>
// //           <p>Token: {q.tokenNumber}</p>
// //           <p>Status: {q.status}</p>

// //           <button onClick={() => update(q.id, "in_progress")}>Start</button>
// //           <button onClick={() => update(q.id, "done")}>Done</button>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }


// import { useEffect, useState } from "react";
// import API from "../services/api";
// import Layout from "../components/Layout";

// export default function ReceptionDashboard() {
//   const [queue, setQueue] = useState([]);

//   const loadQueue = async () => {
//     try {
//       const res = await API.get("/queue?date=2026-03-17");
//       setQueue(res.data);
//     } catch {
//       alert("Error loading queue");
//     }
//   };

//   useEffect(() => {
//     loadQueue();
//   }, []);

//   const updateStatus = async (id, status) => {
//     try {
//       await API.patch(`/queue/${id}`, { status });
//       loadQueue();
//     } catch {
//       alert("Error updating");
//     }
//   };

//   return (
//     <Layout>
//       <h2>Reception Dashboard</h2>

//       {queue.map((q) => (
//         <div key={q.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
//           <p>Token: {q.tokenNumber}</p>
//           <p>Status: {q.status}</p>

//           <button onClick={() => updateStatus(q.id, "in_progress")}>
//             Start
//           </button>

//           <button onClick={() => updateStatus(q.id, "done")}>
//             Done
//           </button>
//         </div>
//       ))}
//     </Layout>
//   );
// }

import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

export default function ReceptionDashboard() {
  const [queue, setQueue] = useState([]);

  const loadQueue = async () => {
    const today = new Date().toISOString().split("T")[0];

    try {
      const res = await API.get(`/queue?date=${today}`);
      setQueue(res.data);
    } catch {
      alert("Error");
    }
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/queue/${id}`, { status });
      loadQueue();
    } catch {
      alert("Error updating");
    }
  };

  return (
    <Layout>
      <h2>🧑‍💼 Reception Dashboard</h2>

      {queue.map((q) => (
        <div key={q.id} style={{
          border: "1px solid #ccc",
          padding: 15,
          marginBottom: 10,
          borderRadius: 10
        }}>
          <p><b>Token:</b> {q.token}</p>
          <p><b>Status:</b> {q.status}</p>

          <button onClick={() => updateStatus(q.id, "in_progress")}>
            Start
          </button>

          <button onClick={() => updateStatus(q.id, "done")}>
            Done
          </button>
        </div>
      ))}
    </Layout>
  );
}