import React from 'react'
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';

function Preview() {
  return (
    <div className='w-100'>
      <h2>Full Name</h2>
      <p className="fs-6 lh-1">Phone:</p>
      <p className="fs-6 lh-1">Email:</p>
      <p className="fs-6 lh-1">LinkedIn</p>
      <p className="fs-6 lh-1">Github</p>
      <p className="fs-6 lh-1">Location</p>
      <Divider className='bg-dark my-3'/>
      <h4>Professional Summary</h4>
      <p>Summary</p>
      <Divider className='bg-dark my-3'/>
      <h4>Technical skills</h4>
      {/* duplicate */}
      <span><Button variant="text">Skill</Button></span>
      <Divider className='bg-dark my-3'/>
      <h4>Education</h4>
      <p className="fs-6 lh-1">Bachelor Degree</p>
      <p className="fs-6 lh-1">College</p>
      <p className="fs-6 lh-1">Year of Graduation</p>
    </div>
  )
}

export default Preview