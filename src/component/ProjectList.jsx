
import React, { useEffect, useState } from 'react'
import {
  getProjects,
  deleteProject,
  updateStatus
} from '../API/ProjectApi'

import { TbStatusChange } from 'react-icons/tb'
import { FaEdit } from 'react-icons/fa'
import { MdDelete } from 'react-icons/md'

import { useNavigate } from 'react-router-dom'
import StatusModal from './StatusModal'

const ProjectList = () => {

  const [projects, setProjects] = useState([])
  const [uniqueDept, setUniqueDept] = useState([])

  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('')
  const [priority, setPriority] = useState('')
  const [status, setStatus] = useState('')

  const [currentPage, setCurrentPage] = useState(1)
  const projectsPerPage = 10

  const [showModal, setShowModal] = useState(false)
  const [projectID, setProjectID] = useState(null)

  const navigate = useNavigate()

  async function fetchData() {
    try {
      const data = await getProjects()

      setProjects(data)

      const departments = [
        ...new Set(data.map(p => p.Department).filter(Boolean))
      ]

      setUniqueDept(departments)

    } catch (error) {
      console.log('Error fetching projects:', error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  async function handleDelete(id) {

    if (!window.confirm('Are you sure you want to delete this project?')) {
      return
    }

    try {
      await deleteProject(id)

      alert('Project deleted successfully')

      fetchData()

    } catch (error) {
      console.log(error)
      alert('Error while deleting project')
    }
  }

  function updateStatusOnList(id) {
    setProjectID(id)
    setShowModal(true)
  }

  function closeModal() {
    setShowModal(false)
    setProjectID(null)
  }

  async function saveStatus(newStatus) {
    try {

      await updateStatus(projectID, newStatus)

      alert('Status updated successfully')

      closeModal()
      fetchData()

    } catch (error) {
      console.log(error)
      alert('Error updating status')
    }
  }

  function handleEdit(project) {
    navigate('/project', {
      state: {
        project: project,
        departments: uniqueDept
      }
    })
  }

  let filteredProjects = projects.filter(p => {

    return (
      p.ProjectName?.toLowerCase().includes(search.toLowerCase()) ||
      p.Details?.toLowerCase().includes(search.toLowerCase())
    )

  })

  if (dept !== '') {
    filteredProjects = filteredProjects.filter(
      p => p.Department?.toLowerCase() === dept.toLowerCase()
    )
  }

  if (priority !== '') {
    filteredProjects = filteredProjects.filter(
      p => p.priority?.toLowerCase() === priority.toLowerCase()
    )
  }

  if (status !== '') {
    filteredProjects = filteredProjects.filter(
      p => p.status?.toLowerCase() === status.toLowerCase()
    )
  }

  const totalProjects = filteredProjects.length
  const totalPages = Math.ceil(totalProjects / projectsPerPage)

  const startIndex = (currentPage - 1) * projectsPerPage
  const endIndex = startIndex + projectsPerPage

  const renderProjects = filteredProjects.slice(startIndex, endIndex)

  function resetFilters() {
    setSearch('')
    setDept('')
    setPriority('')
    setStatus('')
    setCurrentPage(1)
  }

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between mb-3">
        <h3>Project List</h3>

        <button
          onClick={() => navigate('/project', {
            state: { departments: uniqueDept }
          })}
          className="btn btn-primary"
        >
          Add New Project
        </button>
      </div>

      <div className="row mb-3">

        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search project..."
            value={search}
            onChange={e => {
              setSearch(e.target.value)
              setCurrentPage(1)
            }}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={dept}
            onChange={e => {
              setDept(e.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="">All Departments</option>

            {uniqueDept.map((d, i) => (
              <option key={i} value={d}>{d}</option>
            ))}

          </select>
        </div>

        <div className="col-md-2">
          <select
            className="form-select"
            value={priority}
            onChange={e => {
              setPriority(e.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        <div className="col-md-2">
          <select
            className="form-select"
            value={status}
            onChange={e => {
              setStatus(e.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>

        <div className="col-md-2">
          <button
            className="btn btn-secondary w-100"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </div>

      </div>

      <table className="table table-bordered table-striped">

        <thead>
          <tr>
            <th>#</th>
            <th>Project Title</th>
            <th>Department</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {renderProjects.map((proj, i) => (

            <tr key={proj.id}>

              <td>{startIndex + i + 1}</td>

              <td>
                {proj.ProjectName}
                <br />
                <i>{proj.Details}</i>
              </td>

              <td>{proj.Department}</td>
              <td>{proj.startDate}</td>
              <td>{proj.EndDate}</td>
              <td>{proj.priority}</td>
              <td>{proj.status}</td>

              <td>

                <button
                  className="btn btn-primary me-2"
                  title="Update Status"
                  onClick={() => updateStatusOnList(proj.id)}
                >
                  <TbStatusChange />
                </button>

                <button
                  className="btn btn-success me-2"
                  title="Edit Project"
                  onClick={() => handleEdit(proj)}
                >
                  <FaEdit />
                </button>

                <button
                  className="btn btn-danger"
                  title="Delete Project"
                  onClick={() => handleDelete(proj.id)}
                >
                  <MdDelete />
                </button>

              </td>

            </tr>

          ))}

          {renderProjects.length === 0 && (
            <tr>
              <td colSpan="8" className="text-center">
                No projects found
              </td>
            </tr>
          )}

        </tbody>

      </table>

      <div className="d-flex justify-content-between align-items-center">

        <p>
          Showing {totalProjects === 0 ? 0 : startIndex + 1}
          {' - '}
          {Math.min(endIndex, totalProjects)}
          {' of '}
          {totalProjects} Projects
        </p>

        <nav>
          <ul className="pagination">

            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button
                className="page-link"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>
            </li>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (

              <li
                key={page}
                className={`page-item ${currentPage === page ? 'active' : ''}`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              </li>

            ))}

            <li className={`page-item ${currentPage === totalPages || totalPages === 0 ? 'disabled' : ''}`}>
              <button
                className="page-link"
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </li>

          </ul>
        </nav>

      </div>

      <StatusModal
        show={showModal}
        closeModal={closeModal}
        saveStatus={saveStatus}
      />

    </div>
  )
}

export default ProjectList