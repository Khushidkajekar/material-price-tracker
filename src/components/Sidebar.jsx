function Sidebar() {
  return (
    <div style={{
      width: "200px",
      backgroundColor: "#217dda",
      height: "100vh",
      padding: "15px"
    }}>
      <h3>Menu</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Dashboard</li>
        <li>Materials</li>
        <li>Regions</li>
        <li>Reports</li>
      </ul>
    </div>
  );
}

export default Sidebar;