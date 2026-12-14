
import React, { useState } from 'react'
import { FaSave, FaTimes, FaProjectDiagram } from 'react-icons/fa'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import {
  createNewProject,
  updateProject
} from '../API/ProjectApi'

const initialForm = {
  ProjectName: '',
  Details: '',
  startDate: '',
  EndDate: '',
  priority: 'Medium',
  Department: 'Backend',
  status: 'Pending'
}

function ProjectForm() {

  const location = useLocation()
  const navigate = useNavigate()

  const project = location.state?.project

  const [formData, setFormData] = useState({
    ...initialForm,
    ...(project || {})
  })

  const [errors, setErrors] = useState({})

  const uniDepartments = [
    ...new Set([
      ...(location.state?.departments || [
        'AI',
        'Frontend',
        'Backend',
        'Fullstack'
      ]),
      formData.Department
    ])
  ]

  function handleChange(e) {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  function validateForm() {

    let newErrors = {}

    if (!formData.ProjectName.trim()) {
      newErrors.ProjectName = 'Project name is required'
    }

    if (!formData.Details.trim()) {
      newErrors.Details = 'Project details are required'
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required'
    }

    if (!formData.EndDate) {
      newErrors.EndDate = 'End date is required'
    }

    if (
      formData.startDate &&
      formData.EndDate &&
      formData.EndDate < formData.startDate
    ) {
      newErrors.EndDate = 'End date must be after start date'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {

    e.preventDefault()

    if (!validateForm()) return

    try {

      if (project) {

        await updateProject(project.id, formData)

        toast.success('Project updated successfully!')

      } else {

        await createNewProject(formData)

        toast.success('Project created successfully!')

      }

      setTimeout(() => {
        navigate('/')
      }, 1000)

    } catch (error) {

      console.log(error)
      toast.error('Something went wrong!')

    }
  }

  return (

    <div className="container w-50 mt-5">

      <div className="card shadow-sm border-0">

        <div className="card-header bg-primary text-white py-3">

          <h5 className="mb-0">

            <FaProjectDiagram className="me-2" />

            {project ? 'Edit Project' : 'Create New Project'}

          </h5>

        </div>

        <div className="card-body p-4">

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Project Name *
                </label>

                <input
                  type="text"
                  name="ProjectName"
                  className={`form-control ${errors.ProjectName ? 'is-invalid' : ''}`}
                  value={formData.ProjectName}
                  onChange={handleChange}
                  placeholder="Enter project name"
                />

                <div className="invalid-feedback">
                  {errors.ProjectName}
                </div>

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Department *
                </label>

                <select
                  name="Department"
                  className="form-select"
                  value={formData.Department}
                  onChange={handleChange}
                >

                  {uniDepartments.map((dept, i) => (

                    <option key={i} value={dept}>
                      {dept}
                    </option>

                  ))}

                </select>

              </div>

              <div className="col-12 mb-3">

                <label className="form-label">
                  Project Details *
                </label>

                <textarea
                  name="Details"
                  className={`form-control ${errors.Details ? 'is-invalid' : ''}`}
                  rows="3"
                  value={formData.Details}
                  onChange={handleChange}
                  placeholder="Enter project details"
                />

                <div className="invalid-feedback">
                  {errors.Details}
                </div>

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Start Date *
                </label>

                <input
                  type="date"
                  name="startDate"
                  className={`form-control ${errors.startDate ? 'is-invalid' : ''}`}
                  value={formData.startDate}
                  onChange={handleChange}
                />

                <div className="invalid-feedback">
                  {errors.startDate}
                </div>

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  End Date *
                </label>

                <input
                  type="date"
                  name="EndDate"
                  className={`form-control ${errors.EndDate ? 'is-invalid' : ''}`}
                  value={formData.EndDate}
                  onChange={handleChange}
                />

                <div className="invalid-feedback">
                  {errors.EndDate}
                </div>

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Priority
                </label>

                <select
                  name="priority"
                  className="form-select"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Status
                </label>

                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
                </select>

              </div>

            </div>

            <hr />

            <div className="d-flex justify-content-end gap-2">

              <Link to="/" className="btn btn-secondary">

                <FaTimes className="me-2" />

                Cancel

              </Link>

              <button type="submit" className="btn btn-primary">

                <FaSave className="me-2" />

                {project ? 'Update Project' : 'Create Project'}

              </button>

            </div>

          </form>

        </div>

      </div>

      <ToastContainer position="top-right" />

    </div>

  )
}

export default ProjectForm