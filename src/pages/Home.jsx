import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
    {/* landing */}
    <div style={{height:'100vh',backgroundImage:'url("/landing.png")',backgroundSize:'cover',backgroundAttachment:'fixed'}} className='d-flex justify-content-center align-items-center'>
    <div style={{backgroundColor:'#100e0e45'}} className='w-50 p-5 rounded text-light text-center'>
      <h1>Designed to get hired.Your Skills, your story, your job - All in One</h1>
      <Link to={'/resume'} style={{backgroundColor:'#455b6b '}} className='btn text-light mt-3'>Make Your Resume with AI</Link>
    </div>
    </div>
    {/* about */}
    <div className='container-my-5'>
      <h1 className='text-center mb-5'>What's AI rBuilder</h1>
      <div className='row'>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <h6>Resume</h6>
          <p>Resume create unlimited resumes</p>

          <h6>Cover Letters</h6>
          <p>Cover Letters create unlimited resumes</p>

          <h6>Jobs</h6>
          <p>Jobs create unlimited resumes</p>

          <h6>Application</h6>
          <p>Applications create unlimited resumes</p>
        </div>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <img width={'100%'} height={'400px'} src="/about.png" alt="resume" />
        </div>
      </div>
    </div>
    {/* banner */}
    <div style={{height:'80vh',backgroundImage:'url("/banner.png")',backgroundSize:'cover',backgroundPosition:'center',backgroundAttachment:'fixed'}}></div>
    {/* testimony */}
    <div className='container my-5'>
      <h1 className='text-center mb-5'>Testimony</h1>
      <div className='row align-items-center'>
        <div className="col-1"></div>
        <div className="col-5">
          <h5>Trusted by professionals worldwide</h5>
          <p style={{textAlign:'justify'}}>At LiveCareer, we don't just help you create résumés — we help you land the job.</p>
          <p style={{textAlign:'justify'}}>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
          <p style={{textAlign:'justify'}}>.Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
        </div>
        <div className="col-1"></div>
        <div className="col-5">
          <div className="row">
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="img" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="img" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="img" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="img" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="img" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="img" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="img" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="img" />
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home