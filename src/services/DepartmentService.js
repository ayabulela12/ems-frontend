import axios from "axios";

const REST_API_BASE_URL =
    `${import.meta.env.VITE_API_URL}/api/departments`;

export const getAllDepartments = async () => await axios.get(REST_API_BASE_URL);
export const createDepartment = async (department) => await axios.post(REST_API_BASE_URL, department);
export const getDepartmentById = async (id) => await axios.get(`${REST_API_BASE_URL}/${id}`);
export const updateDepartment = async (departmentId, department) => await axios.put(`${REST_API_BASE_URL}/${departmentId}`, department);
export const deleteDepartment = async (departmentId) => await axios.delete(`${REST_API_BASE_URL}/${departmentId}`);