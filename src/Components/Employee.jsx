import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService'
import { getAllDepartments } from '../services/DepartmentService'
import { useNavigate, useParams } from 'react-router-dom'

const Employee = () => {
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [departmentId, setDepartmentId] = useState('')
    const [departments, setDepartments] = useState([])

    useEffect(() => {
        getAllDepartments().then((response) => {
            setDepartments(response.data);
        }).catch(error => {
            console.error(error)
        })
    }, []);

    const {id} = useParams();
    const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: '',
        department: ''
    })

    const navigator = useNavigate()
    useEffect(() => {
        if (id !== -1) {
            getEmployee(id).then((response) => {
                setFirstName(response.data.firstName)
                setLastName(response.data.lastName)
                setEmail(response.data.email)
                setDepartmentId(response.data.departmentId)
            }).catch(error => {
                console.error(error)
            })
        }
    },[id])


    function saveorUpdateEmployee(e) {
        e.preventDefault();
            
        if (validateForm()) {
            const employee = {firstName, lastName, email, departmentId};
            console.log((employee));

            if(id){
                updateEmployee(id, employee).then((response) => {
                    console.log(response.data);
                    navigator('/employees');
                }).catch(error => {
                    console.error(error)
                })
            }else{
                createEmployee(employee).then((response) => {
                    console.log(response.data);
                    navigator('/employees');
                }).catch(error => {
                    console.error(error)
                })
            }


    }
    }

    function validateForm() {
        let valid = true;
        const errorsCopy = { ...errors };

        if (!firstName.trim()) {
            errorsCopy.firstName = 'First name is required';
            valid = false;
        } else {
            errorsCopy.firstName = '';
        }

        if (!lastName.trim()) {
            errorsCopy.lastName = 'Last name is required';
            valid = false;
        } else {
            errorsCopy.lastName = '';
        }

        if (!email.trim()) {
            errorsCopy.email = 'Email is required';
            valid = false;
        } else {
            errorsCopy.email = '';
        }

        if (departmentId) {
            errorsCopy.department = '';
        } else {
            errorsCopy.department = 'Department is required';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function pageTitle() {
        if (id) {
            return <h2 className="text-center mt-3">Update Employee</h2>
        } else {
            return <h2 className="text-center mt-3">Add Employee</h2>
        }
    }

  return (
    <div className='container'>
      <div className="row"> 
        <div className="card col-md-6 offset-md-3 offset-md-3 mt-5">
            {pageTitle()}
            <div className="card-body">
                <div className="form-group mb-2">
                    <label className="form-label">First Name :</label>
                    <input 
                        type="text"
                        placeholder="Enter First Name"
                        name="firstName"
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />  
                    {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                </div>
                <div className="form-group mb-2">
                    <label className="form-label">Last Name :</label>
                    <input 
                        type="text"
                        placeholder="Enter Last Name"
                        name="lastName"
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />  
                    {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                </div>
                <div className="form-group mb-2">
                    <label className="form-label">Email :</label>
                    <input 
                        type="text"
                        placeholder="Enter Emails"
                        name="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />  
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                   <div className="form-group mb-2">
                    <label className="form-label">Select Department :</label>
                    <select 
                    className={`form-control ${errors.department ? 'is-invalid' : ''}`}
                    value={departmentId}
                    onChange={(e) => setDepartmentId(e.target.value)}>

                        <option value="">Select Department</option>

                        {Array.isArray(departments) && departments.map((department) => (
                            <option key={department.id} value={department.id}>
                                {department.departmentName}
                            </option>
                        ))}

                    </select>
                    {errors.department && <div className="invalid-feedback">{errors.department}</div>}
                </div>
                <button className="btn btn-success mt-3" onClick={saveorUpdateEmployee}>Submit</button>
              


                </div>
            </div>
  

        </div>

        

      </div>
   
  )
}

export default Employee;