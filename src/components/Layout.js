import "./Layout.css";

export default function Layout({ children }) {
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  return (
    <div className="layout">
      <div className="sidebar">
        <h2>CMS</h2>

        <p><b>{name}</b></p>
        <p>{role}</p>

        <hr />

        {role === "Admin" && <p>Manage Users</p>}
        {role === "Patient" && <p>My Appointments</p>}
        {role === "Doctor" && <p>Doctor Queue</p>}
        {role === "Receptionist" && <p>Queue Control</p>}

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>

      <div className="main">{children}</div>
    </div>
  );
}