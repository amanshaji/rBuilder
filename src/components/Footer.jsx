import React from 'react'
import { FaFacebookSquare } from 'react-icons/fa'
import { FaSquareInstagram, FaSquareXTwitter } from 'react-icons/fa6'
import { MdMailOutline, MdOutlineLocalPhone } from 'react-icons/md'

function Footer() {
  return (
    <div className='container-fluid text-light p-5' style={{height:'400px',backgroundColor:'black'}}>
      <div className='row'>
        <div className="col-lg-4">
          <h4>AI Resume Builder</h4>
          <p style={{textAlign:'justify'}}>At rBuilder, we understand that a great career starts with a great resume. Our mission is to simplify the resume creation process for students, job seekers, and professionals by providing an intuitive and user-friendly tool that helps you craft personalized, visually appealing, and ATS-friendly resumes — without the need for design or formatting skills.</p>
        </div>
        <div className="col-lg-4"></div>
        <div className="col-lg-4">
          <h4>Contact Us</h4>
          <p><MdMailOutline /> resumeBuilder@gmail.com</p>
          <p><MdOutlineLocalPhone /> +91 7826594852</p>
          <h5 className='my-3'>Connect With Us</h5>
          <div className='fs-5'>
            <FaSquareInstagram />
            <FaFacebookSquare className='mx-2'/>
            <FaSquareXTwitter />
          </div>
        </div>
      </div>
      <h6 className='text-center my-3'>Designed and Built with ❤️ using React</h6>
      </div>
  )
}

export default Footer