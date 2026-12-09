import React from 'react'
import { IoDocumentText } from 'react-icons/io5'

function Resume() {
  return (
    <div style={{minHeight:"80vh"}} className='my-5'>
      <h1 className='text-center'>Create a ATS Friendly Resume in Minutes with AI</h1>
      <div className="container">
        <div className="row">
          <div className="col-md-1"></div>
          <div className="col-md-4 rounded p-5 shadow text-center">
          <IoDocumentText />
          <h4>Add your Information</h4>
          <p>Our AI will generate Skills and Summary</p>
          <h5>Step 1</h5>
          </div>

          <div className="col-md-2"></div>
          <div className="col-md-4 rounded p-5 shadow text-center">
          <IoDocumentText />
          <h4>Download your Resume</h4>
          <p></p>
          <h5></h5>
          </div>

          <div className="col-md-1"></div>
        </div>
      </div>
    </div>
  )
}

export default Resume