import React from 'react'
import {Link} from 'react-router-dom'

function Pnf() {
  return (
    <div style={{height:'90vh'}} className='d-flex justify-content-center align-items-center flex-column'>
      <img width={'90%'} height={'75%'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQysUYA2xO7LyuRkjWPsJ0eCSM8g5Bf5rKfLfftlc7PKRCxFqUw18KtPJP&s=10" alt="Page not Found" />
      <h6>WE ARE SORRY LOOKS LIKE YOU'RE LOST</h6>
      <p>Page you are looking for is not available</p>
      <Link to='/' className='btn btn-dark'>Back to Home</Link>
    </div>
  )
}

export default Pnf