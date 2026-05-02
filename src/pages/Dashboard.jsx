import "./Dashboard.css"

function Dashboard({ employees }) {

  const totalEmployees = employees.length

  const itEmployees =
    employees.filter(
      (employee) =>
        employee.department.toLowerCase() === "it"
    ).length

  const hrEmployees =
    employees.filter(
      (employee) =>
        employee.department.toLowerCase() === "hr"
    ).length

  const financeEmployees =
    employees.filter(
      (employee) =>
        employee.department.toLowerCase() === "finance"
    ).length

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">Dashboard</h1>

      <div className="stats-container">

        <div className="stat-card total">
          <h2>Total Employees</h2>
          <h3>{totalEmployees}</h3>
        </div>

        <div className="stat-card it">
          <h2>IT Department</h2>
          <h3>{itEmployees}</h3>
        </div>

        <div className="stat-card hr">
          <h2>HR Department</h2>
          <h3>{hrEmployees}</h3>
        </div>

        <div className="stat-card finance">
          <h2>Finance Department</h2>
          <h3>{financeEmployees}</h3>
        </div>

      </div>

    </div>
  )
}

export default Dashboard