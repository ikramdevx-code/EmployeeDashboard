import "./EmployeeCard.css"

function EmployeeCard({
  employee,
  deleteEmployee
}) {

  return (
    <div className="employee-card">

      <h3 className="employee-name">{employee.name}</h3>

      <p className="employee-email">
        <span className="label">Email:</span> {employee.email}
      </p>

      <p className="employee-department">
        <span className="label">Department:</span> {employee.department}
      </p>

      <button
        className="delete-btn"
        onClick={() =>
          deleteEmployee(employee.id)
        }
      >
        Delete
      </button>

    </div>
  )
}

export default EmployeeCard