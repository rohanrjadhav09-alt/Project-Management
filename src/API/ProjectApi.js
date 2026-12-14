
import axiosInstance from './api'

export async function getProjects() {
  const res = await axiosInstance.get('/projects')
  return res.data
}

export async function createNewProject(data) {
  const res = await axiosInstance.post('/projects', data)
  return res.data
}

export async function deleteProject(id) {
  const res = await axiosInstance.delete(`/projects/${id}`)
  return res.data
}

export async function updateStatus(id, status) {
  const res = await axiosInstance.put(`/projects/${id}`, {
    status: status
  })
  return res.data
}

export async function updateProject(id, data) {
  const res = await axiosInstance.put(`/projects/${id}`, data)
  return res.data
}