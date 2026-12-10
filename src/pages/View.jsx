import React from 'react'
import Preview from '../components/Preview'
import { FaBackward, FaFileDownload, FaHistory } from 'react-icons/fa'
import Edit from '../components/Edit'
import { MdTextSnippet } from 'react-icons/md'
import {Link} from 'react-router-dom'

function View() {
  return (
    <div className='container my-5'>
      <div className="row">
        <div className="col-lg-2"></div>
        <div className="col-lg-8">
         <div className='d-flex justify-content-center align-items-center'>
            {/* navigation icons */}
            {/* download */}
            <button style={{color:'#85583d'}} className='btn me-2'><FaFileDownload className='fs-3' />Download CV</button>
            {/* edit */}
            <Edit/>
            {/* all resumes */}
            <Link to={'/all-resumes'} style={{color:'#85583d'}} className='btn mx-2' ><MdTextSnippet className='fs-3' />All Resumes</Link>
            {/* download history */}
            <Link to={'/downloads'} style={{color:'#85583d'}} className='btn' ><FaHistory className='fs-3' />Download History</Link>
            {/* back */}
            <Link to={'/resume-details'} style={{color:'#85583d'}} className='btn mx-2' ><FaBackward className='fs-3' />Back</Link>
         </div>
         {/* preview of resume */}
          <div className="p-5">
            <Preview/>
          </div>
        </div>
        <div className="col-lg-2"></div>
      </div>
    </div>
  )
}

export default View