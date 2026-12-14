
import React, { useEffect, useState } from 'react'

const StatusModal = ({ show, closeModal, saveStatus }) => {

  const [status, setStatus] = useState('')

  useEffect(() => {
    if (show) {
      setStatus('')
    }
  }, [show])

  function handleSubmit() {

    if (status === '') {
      alert('Please select status')
      return
    }

    saveStatus(status)
  }

  if (!show) return null

  return (

    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >

      <div className="modal-dialog modal-dialog-centered">

        <div className="modal-content">

          <div className="modal-header">

            <h5 className="modal-title">
              Update Project Status
            </h5>

            <button
              type="button"
              className="btn-close"
              onClick={closeModal}
            />

          </div>

          <div className="modal-body">

            <label className="form-label">
              Select Status
            </label>

            <select
              className="form-select"
              value={status}
              onChange={e => setStatus(e.target.value)}
            >

              <option value="">Select status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>

            </select>

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              onClick={closeModal}
            >
              Close
            </button>

            <button
              className="btn btn-primary"
              onClick={handleSubmit}
            >
              Save Changes
            </button>

          </div>

        </div>

      </div>

    </div>

  )
}

export default StatusModal