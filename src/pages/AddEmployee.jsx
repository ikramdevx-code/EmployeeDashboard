import { useState } from "react"
import "./AddEmployee.css"

function AddEmployee({ addEmployee }) {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [department, setDepartment] = useState("")

  const handleSubmit = (e) => {

    e.preventDefault()

    if (
      name === "" ||
      email === "" ||
      department === ""
    ) {
      alert("All fields are required")
      return
    }

    const newEmployee = {
      id: Date.now(),
      name: name,
      email: email,
      department: department
    }

    addEmployee(newEmployee)

    setName("")
    setEmail("")
    setDepartment("")
  }

  return (
    <div className="add-employee-page">

      <h1 className="add-employee-title">Add Employee</h1>

      <form className="employee-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <input
            id="department"
            type="text"
            placeholder="Enter Department"
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)
            }
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Employee
        </button>

      </form>

    </div>
  )
}

export default AddEmployee