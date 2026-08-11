import axios from "axios";

const DEPARTMENT_REST_API_BASE_URL = "http://localhost:8080/api/departments";

export const getAllDepartments = async () => await axios.get(DEPARTMENT_REST_API_BASE_URL);
export const createDepartment = async (department) => await axios.post(DEPARTMENT_REST_API_BASE_URL, department);
export const getDepartmentById = async (id) => await axios.get(`${DEPARTMENT_REST_API_BASE_URL}/${id}`);
export const updateDepartment = async (departmentId, department) => await axios.put(`${DEPARTMENT_REST_API_BASE_URL}/${departmentId}`, department);
export const deleteDepartment = async (departmentId) => await axios.delete(`${DEPARTMENT_REST_API_BASE_URL}/${departmentId}`);