// // // import { useEffect, useState } from "react";
// // // import API from "../services/api";
// // // import "../styles/Dashboard.css";

// // // export default function AdminDashboard() {
// // //   const [users, setUsers] = useState([]);

// // //   useEffect(() => {
// // //     API.get("/admin/users").then((res) => setUsers(res.data));
// // //   }, []);

// // //   return (
// // //     <div className="container">
// // //       <h2>Admin</h2>

// // //       {users.map((u) => (
// // //         <div className="card" key={u.id}>
// // //           {u.name} - {u.role}
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }

// // import { useEffect, useState } from "react";
// // import API from "../services/api";
// // import Layout from "../components/Layout";

// // export default function AdminDashboard() {
// //   const [users, setUsers] = useState([]);

// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [role, setRole] = useState("Patient");

// //   const loadUsers = async () => {
// //     try {
// //       const res = await API.get("/admin/users");
// //       setUsers(res.data);
// //     } catch {
// //       alert("Error loading users");
// //     }
// //   };

// //   useEffect(() => {
// //     loadUsers();
// //   }, []);

// //   const createUser = async () => {
// //     try {
// //       await API.post("/admin/users", {
// //         name,
// //         email,
// //         password,
// //         role,
// //       });

// //       alert("User Created");
// //       loadUsers();
// //     } catch {
// //       alert("Error creating user");
// //     }
// //   };

// //   return (
// //     <Layout>
// //       <h2>Admin Dashboard</h2>

// //       <h3>Create User</h3>

// //       <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
// //       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
// //       <input placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

// //       <select onChange={(e) => setRole(e.target.value)}>
// //         <option>Patient</option>
// //         <option>Doctor</option>
// //         <option>Receptionist</option>
// //       </select>

// //       <button onClick={createUser}>Create</button>

// //       <h3>All Users</h3>

// //       {users.map((u) => (
// //         <div key={u.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
// //           <p>Name: {u.name}</p>
// //           <p>Role: {u.role}</p>
// //         </div>
// //       ))}
// //     </Layout>
// //   );
// // }


// import { useEffect, useState } from "react";
// import API from "../services/api";
// import Layout from "../components/Layout";

// export default function AdminDashboard() {
//   const [users, setUsers] = useState([]);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [role, setRole] = useState("Doctor");
//   const [password, setPassword] = useState("");

//   const loadUsers = async () => {
//     const res = await API.get("/admin/users");
//     setUsers(res.data);
//   };

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const createUser = async () => {
//     await API.post("/admin/users", {
//       name,
//       email,
//       password,
//       role,
//     });

//     alert("User Created");
//     loadUsers();
//   };

//   return (
//     <Layout>
//       <h2>👑 Admin Dashboard</h2>

//       <h3>Create User</h3>

//       <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <input placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

//       <select onChange={(e) => setRole(e.target.value)}>
//         <option>Doctor</option>
//         <option>Receptionist</option>
//         <option>Patient</option>
//       </select>

//       <button onClick={createUser}>Create</button>

//       <h3>Users</h3>

//       {users.map((u) => (
//         <div key={u.id}>
//           {u.name} - {u.role}
//         </div>
//       ))}
//     </Layout>
//   );
// }

import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Doctor");
  const [password, setPassword] = useState("");

  const loadUsers = async () => {
    const res = await API.get("/admin/users");
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const createUser = async () => {
    await API.post("/admin/users", {
      name,
      email,
      password,
      role,
    });

    alert("User Created");
    loadUsers();
  };

  return (
    <Layout>
      <h2>👑 Admin Dashboard</h2>

      <h3>Create User</h3>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

      <select onChange={(e) => setRole(e.target.value)}>
        <option>Doctor</option>
        <option>Receptionist</option>
        <option>Patient</option>
      </select>

      <button onClick={createUser}>Create</button>

      <h3>Users</h3>

      {users.map((u) => (
        <div key={u.id}>
          {u.name} - {u.role}
        </div>
      ))}
    </Layout>
  );
}