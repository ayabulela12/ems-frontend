import React, { useState } from 'react'
import { useEffect } from 'react'
import { getAllDepartments } from '../services/DepartmentService'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { deleteDepartment } from '../services/DepartmentService'


const ListDepartment = () => {
    const navigator = useNavigate();

    // let dummyData = [
    //     {
    //         "id": 1,
    //         "departmentName": "IT",
    //         "departmentDescription": "Software Development",
    //     },
    //      {
    //         "id": 2,
    //         "departmentName": "Finance",
    //         "departmentDescription": "Financial Management",
    //     },
    //      {
    //         "id": 3,
    //         "departmentName": "HR",
    //         "departmentDescription": "Human Resources",
    //     },
    //      {
    //         "id": 4,
    //         "departmentName": "Sales",
    //         "departmentDescription": "Sales and Marketing",
    //     }

    // ]

    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        ListOfDepartments();
    }, []);

    function ListOfDepartments() {
        getAllDepartments().then((response) => {
            console.log(response.data);
            setDepartments(response.data);
        }).catch(error => {
            console.error(error);
        })
    }
    function updateDepartment(id) {
        navigator(`/edit-department/${id}`)
    }

    function removeDepartment(id) {
        deleteDepartment(id).then((response) => {
            console.log(response.data);
            ListOfDepartments();
        }).catch(error => {
            console.error(error);
        })
    }

    
    return (
        <div className='container mt-5'>
            <h2 className='text-center'>List of Departments</h2>
            <Link to="/add-department" className='btn btn-primary mb-2'>Add Department</Link>
            <table className='table table-striped table-bordered mt-3'>
                <thead>
                    <tr>
                        <th>Department Id</th>
                        <th>Department Name</th>
                        <th>Department Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {departments.map((dept) => (
                        <tr key={dept.id}>
                            <td>{dept.id}</td>
                            <td>{dept.departmentName}</td>
                            <td>{dept.departmentDescription}</td>
                            <td>
                                <button className='btn btn-info' onClick={() => updateDepartment(dept.id)}>Update</button>
                                <button className='btn btn-danger' style={{marginLeft: "15px"}} onClick={() => removeDepartment(dept.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
  )
}

export default ListDepartment