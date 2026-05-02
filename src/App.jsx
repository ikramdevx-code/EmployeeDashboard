import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"


import Dashboard from "./pages/Dashboard"
import Employees from "./pages/Employees"
import AddEmployee from "./pages/AddEmployee"
import Navbar from "./components/Navbar"


function App() {
  const [employees, setEmployees] = useState([])

  useEffect(() => {

    const dummyEmployees = [
      {
        id: 1,
        name: "Ali",
        email: "ali@gmail.com",
        department: "IT"
      },

      {
        id: 2,
        name: "Ahmed",
        email: "ahmed@gmail.com",
        department: "HR"
      },

      {
        id: 3,
        name: "Waleed",
        email: "waleed@gmail.com",
        department: "Finance"
      }
    ]

    setEmployees(dummyEmployees)

  }, [])

  const deleteEmployee = (id) => {

    const updatedEmployees =
      employees.filter((employee) =>
        employee.id !== id
      )

    setEmployees(updatedEmployees)
  }

  const addEmployee = (newEmployee) => {

    setEmployees([
      ...employees,
      newEmployee
    ])
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Dashboard
              employees={employees}
            />
          }
        />

        <Route
          path="/employees"
          element={
            <Employees
              employees={employees}
              deleteEmployee={deleteEmployee}
            />
          }
        />

        <Route
          path="/addemployee"
          element={
            <AddEmployee
              addEmployee={addEmployee}
            />
          }
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App