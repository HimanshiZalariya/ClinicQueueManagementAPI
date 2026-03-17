// // import { useEffect, useState } from "react";
// // import API from "../services/api";
// // import "../styles/Dashboard.css";

// // export default function DoctorDashboard() {
// //   const [queue, setQueue] = useState([]);

// //   useEffect(() => {
// //     API.get("/doctor/queue").then((res) => setQueue(res.data));
// //   }, []);

// //   return (
// //     <div className="container">
// //       <h2>Doctor</h2>

// //       {queue.map((q) => (
// //         <div className="card" key={q.appointmentId}>
// //           <p>{q.patientName}</p>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import API from "../services/api";
// import Layout from "../components/Layout";

// export default function DoctorDashboard() {
//   const [queue, setQueue] = useState([]);

//   useEffect(() => {
//     loadQueue();
//   }, []);

//   const loadQueue = async () => {
//     try {
//       const res = await API.get("/doctor/queue");
//       setQueue(res.data);
//     } catch {
//       alert("Error loading doctor queue");
//     }
//   };

//   return (
//     <Layout>
//       <h2>Doctor Dashboard</h2>

//       {queue.map((q) => (
//         <div key={q.appointmentId} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
//           <p>Patient: {q.patientName}</p>
//           <p>Appointment ID: {q.appointmentId}</p>
//         </div>
//       ))}
//     </Layout>
//   );
// }

import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

export default function DoctorDashboard() {
  const [queue, setQueue] = useState([]);
  const [notes, setNotes] = useState("");

  const loadQueue = async () => {
    try {
      const res = await API.get("/doctor/queue");
      setQueue(res.data);
    } catch {
      alert("Error loading queue");
    }
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const addPrescription = async (id) => {
    try {
      await API.post(`/prescriptions/${id}`, {
        medicines: [{ name: "Paracetamol", dosage: "1-0-1" }],
        notes,
      });
      alert("Prescription Added");
    } catch {
      alert("Error");
    }
  };

  return (
    <Layout>
      <h2>👨‍⚕️ Doctor Dashboard</h2>

      {queue.map((q) => (
        <div key={q.appointmentId} style={{
          border: "1px solid #ccc",
          padding: 15,
          marginBottom: 10,
          borderRadius: 10
        }}>
          <p><b>Token:</b> {q.token}</p>
          <p><b>Patient:</b> {q.patientName}</p>

          <input
            placeholder="Notes"
            onChange={(e) => setNotes(e.target.value)}
          />

          <button onClick={() => addPrescription(q.appointmentId)}>
            Add Prescription
          </button>
        </div>
      ))}
    </Layout>
  );
}