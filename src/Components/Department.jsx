import React, { useState, useEffect } from 'react'
import { createDepartment, getDepartmentById } from '../services/DepartmentService'
import { useNavigate, useParams } from 'react-router-dom';
import { updateDepartment } from '../services/DepartmentService'




const Department = () => {
    const { id } = useParams();

    const [departmentName, setDepartmentName] = useState('');
    const [departmentDescription, setDepartmentDescription] = useState('');

    const navigator = useNavigate();

    useEffect(() => {
       getDepartmentById(id).then((response) => {
            setDepartmentName(response.data.departmentName);
            setDepartmentDescription(response.data.departmentDescription);
        }).catch(error => {
            console.error(error);
        })
    },[id])

    function saveorUpdateDepartment(e) {
        e.preventDefault();
        const department = {departmentName, departmentDescription};
        console.log(department);

        if (id) {
            updateDepartment(id, department).then((response) => {
                console.log(response.data);
                navigator('/departments');
            }).catch(error => {
                console.error(error);
            });
        } else {
            createDepartment(department).then((response) => {
                console.log(response.data);
                navigator('/departments');
            }).catch(error => {
                console.error(error);
            })
        }
    }

    function pageTitle() {
        if (id) {
            return <h2 className='text-center mt-3'>Update Department</h2>
        } else {
            return <h2 className='text-center mt-3'>Add Department</h2>
        }
    }
  return (
    <div className='container mt-5'>
        <div className='row'>
            <div className='card col-md-6 offset-md-3 offset-md-3'>
                {pageTitle()}
                <div className='card-body'>
                    <form>
                        <div className='form-group mb-2'>
                            <label>Department Name</label>
                            <input type='text' 
                            className='form-control' 
                            placeholder='Enter Department Name' 
                            value={departmentName} 
                            onChange={(e) => setDepartmentName(e.target.value)} />
                        </div>
                        <div className='form-group mb-2'>
                            <label>Department Description</label>
                            <input type='text' 
                            className='form-control' 
                            placeholder='Enter Department Description' 
                            value={departmentDescription} 
                            onChange={(e) => setDepartmentDescription(e.target.value)} />
                        </div>
                        <button onClick={(e) => saveorUpdateDepartment(e)} className='btn btn-success'>Save</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Department