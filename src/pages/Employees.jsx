import "./Employees.css"
import EmployeeCard from "../components/EmployeeCard"

function Employees({
  employees,
  deleteEmployee
}) {

  return (
    <div className="employees-page">

      <h1 className="employees-title">Employees Page</h1>

      <h2 className="employees-count">Total Employees: {employees.length}</h2>

      <div className="employees-list">
        {
          employees.map((employee) => (

            <EmployeeCard
              key={employee.id}
              employee={employee}
              deleteEmployee={deleteEmployee}
            />

          ))
        }
      </div>

    </div>
  )
}

export default Employees