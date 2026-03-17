// // // // import { useState } from "react";
// // // // import API from "../services/api";
// // // // import "../styles/Dashboard.css";

// // // // export default function PatientDashboard() {
// // // //   const [date, setDate] = useState("");
// // // //   const [slot, setSlot] = useState("");

// // // //   const book = async () => {
// // // //     await API.post("/appointments", { date, slot });
// // // //     alert("Booked");
// // // //   };

// // // //   return (
// // // //     <div className="container">
// // // //       <h2>Patient</h2>

// // // //       <input type="date" onChange={(e) => setDate(e.target.value)} />
// // // //       <input placeholder="Slot" onChange={(e) => setSlot(e.target.value)} />

// // // //       <button onClick={book}>Book Appointment</button>
// // // //     </div>
// // // //   );
// // // // }


// // // import { useState } from "react";
// // // import API from "../services/api";
// // // import Layout from "../components/Layout";


// // // export default function PatientDashboard() {
// // //   const [date, setDate] = useState("");
// // //   const [slot, setSlot] = useState("");

// // //   const bookAppointment = async () => {
// // //     try {
// // //       await API.post("/appointments", { date, slot });
// // //       alert("Appointment Booked");
// // //     } catch {
// // //       alert("Error booking appointment");
// // //     }
// // //   };

// // //   return (
// // //     <Layout>
// // //       <h2>Patient Dashboard</h2>

// // //       <div>
// // //         <input
// // //           type="date"
// // //           onChange={(e) => setDate(e.target.value)}
// // //         />

// // //         <input
// // //           placeholder="Time Slot"
// // //           onChange={(e) => setSlot(e.target.value)}
// // //         />

// // //         <button onClick={bookAppointment}>
// // //           Book Appointment
// // //         </button>
// // //       </div>
// // //     </Layout>
// // //   );
// // // }


// // import { useState, useEffect } from "react";
// // import API from "../services/api";
// // import Layout from "../components/Layout";

// // export default function PatientDashboard() {
// //   const [date, setDate] = useState("");
// //   const [slot, setSlot] = useState("");
// //   const [appointments, setAppointments] = useState([]);

// //   const loadAppointments = async () => {
// //     try {
// //       const res = await API.get("/appointments/my");
// //       setAppointments(res.data);
// //     } catch {
// //       alert("Error loading appointments");
// //     }
// //   };

// //   useEffect(() => {
// //     loadAppointments();
// //   }, []);

// //   const bookAppointment = async () => {
// //     try {
// //       await API.post("/appointments", { date, slot });
// //       alert("Appointment Booked");
// //       loadAppointments();
// //     } catch {
// //       alert("Error booking");
// //     }
// //   };

// //   return (
// //     <Layout>
// //       <h2>Patient Dashboard</h2>

// //       <div>
// //         <input type="date" onChange={(e) => setDate(e.target.value)} />
// //         <input placeholder="Slot" onChange={(e) => setSlot(e.target.value)} />
// //         <button onClick={bookAppointment}>Book</button>
// //       </div>

// //       <h3>My Appointments</h3>

// //       {appointments.map((a) => (
// //         <div key={a.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
// //           <p>Date: {a.date}</p>
// //           <p>Slot: {a.slot}</p>
// //           <p>Status: {a.status}</p>
// //         </div>
// //       ))}
// //     </Layout>
// //   );
// // }


// import { useEffect, useState } from "react";
// import API from "../services/api";
// import Layout from "../components/Layout";

// export default function PatientDashboard() {
//   const [appointments, setAppointments] = useState([]);
//   const [date, setDate] = useState("");
//   const [slot, setSlot] = useState("");

//   const loadAppointments = async () => {
//     try {
//       const res = await API.get("/appointments/my");
//       setAppointments(res.data);
//     } catch {
//       alert("Error loading appointments");
//     }
//   };

//   useEffect(() => {
//     loadAppointments();
//   }, []);

//   const bookAppointment = async () => {
//     if (!date || !slot) {
//       alert("Fill all fields");
//       return;
//     }

//     try {
//       await API.post("/appointments", { date, slot });
//       alert("Appointment Booked ✅");
//       setDate("");
//       setSlot("");
//       loadAppointments();
//     } catch {
//       alert("Booking Failed ❌");
//     }
//   };

//   return (
//     <Layout>
//       <h2>👤 Patient Dashboard</h2>

//       {/* Booking Form */}
//       <div style={{
//         border: "1px solid #ccc",
//         padding: 20,
//         borderRadius: 10,
//         marginBottom: 20
//       }}>
//         <h3>📅 Book Appointment</h3>

//         <input
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//         />

//         <input
//           placeholder="Time Slot (e.g. 10:00 AM)"
//           value={slot}
//           onChange={(e) => setSlot(e.target.value)}
//           style={{ marginLeft: 10 }}
//         />

//         <button onClick={bookAppointment} style={{ marginLeft: 10 }}>
//           Book
//         </button>
//       </div>

//       {/* Appointment List */}
//       <h3>📋 My Appointments</h3>

//       {appointments.length === 0 && <p>No appointments</p>}

//       {appointments.map((a) => (
//         <div key={a.id} style={{
//           border: "1px solid #ddd",
//           padding: 15,
//           borderRadius: 10,
//           marginBottom: 10,
//           background: "#f9f9f9"
//         }}>
//           <p><b>Date:</b> {a.date}</p>
//           <p><b>Slot:</b> {a.slot}</p>
//           <p><b>Status:</b> {a.status}</p>
//         </div>
//       ))}
//     </Layout>
//   );
// }

import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");

  const loadAppointments = async () => {
    try {
      const res = await API.get("/appointments/my");
      setAppointments(res.data);
    } catch {
      alert("Error loading appointments");
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const bookAppointment = async () => {
    if (!date || !slot) {
      alert("Fill all fields");
      return;
    }

    try {
      await API.post("/appointments", { date, slot });
      alert("Appointment Booked ✅");
      setDate("");
      setSlot("");
      loadAppointments();
    } catch {
      alert("Booking Failed ❌");
    }
  };

  return (
    <Layout>
      <h2>👤 Patient Dashboard</h2>

      {/* Booking Form */}
      <div style={{
        border: "1px solid #ccc",
        padding: 20,
        borderRadius: 10,
        marginBottom: 20
      }}>
        <h3>📅 Book Appointment</h3>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          placeholder="Time Slot (e.g. 10:00 AM)"
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
          style={{ marginLeft: 10 }}
        />

        <button onClick={bookAppointment} style={{ marginLeft: 10 }}>
          Book
        </button>
      </div>

      {/* Appointment List */}
      <h3>📋 My Appointments</h3>

      {appointments.length === 0 && <p>No appointments</p>}

      {appointments.map((a) => (
        <div key={a.id} style={{
          border: "1px solid #ddd",
          padding: 15,
          borderRadius: 10,
          marginBottom: 10,
          background: "#f9f9f9"
        }}>
          <p><b>Date:</b> {a.date}</p>
          <p><b>Slot:</b> {a.slot}</p>
          <p><b>Status:</b> {a.status}</p>
        </div>
      ))}
    </Layout>
  );
}