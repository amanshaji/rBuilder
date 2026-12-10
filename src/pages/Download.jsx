import React from 'react'
import { FaTrashAlt } from 'react-icons/fa'
import { IoMdArrowRoundBack } from 'react-icons/io'
import {Link} from 'react-router-dom'

function Download() {
  return (
    <div className='container my-5'>
      <div className='d-flex justify-content-between align-items-center'>
        <h2>Downloaded Resumes History</h2>
        <Link to='/resume-details' ><IoMdArrowRoundBack />Back</Link>
      </div>
      <div className="row">
        {/* duplicate resumes */}
        <div className="col-lg-4 mb-3">
          <div style={{height:'300px'}} className='shadow p-3 rounded'>
            <div className="d-flex justify-content-between align-items-center">
              <h6>Review at Time Stamp</h6>
              <button className='btn text-danger'><FaTrashAlt /></button>
            </div>
            <div className="mt-3 text-center">
              <img className='w-100' height={'200px'} src="https://cdn-icons-png.flaticon.com/512/5404/5404040.png" alt="CV" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Download