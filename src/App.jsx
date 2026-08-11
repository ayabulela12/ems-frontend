import { useState } from 'react'
import './App.css'
import ListEmployee from './Components/ListEmployee'
import Header from './Components/Header.jsx'
import Footer from './Components/Footer.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Employee from './Components/Employee'
import ListDepartment from './Components/ListDepartment'
import Department from './Components/Department'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter >
    <Header />
    <Routes>
      {/* //http://localhost:3000 */}
      <Route path="/" element={<ListEmployee />}></Route>

       {/* //http://localhost:3000/employees */}
      <Route path="/employees" element={<ListEmployee />}></Route>

      {/* //http://localhost:3000/add-employee */}
      <Route path="/add-employee" element={<Employee />}></Route>
      
       {/* //http://localhost:3000/edit-employee/:id */}
      <Route path="/edit-employee/:id" element={<Employee />}></Route>

      {/* //http://localhost:3000/departments */}
      <Route path="/departments" element={<ListDepartment />}></Route>

      {/* //http://localhost:3000/add-department */}
      <Route path="/add-department" element={<Department />}></Route>
      <Route path="/edit-department/:id" element={<Department />}></Route>

    </Routes>
     <Footer />
    </BrowserRouter>
   
  
    </>
  )
}

export default App
