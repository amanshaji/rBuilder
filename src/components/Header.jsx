import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';

function Header() {
  const aboutContent = "At rBuilder, we understand that a great career starts with a great resume. Our mission is to simplify the resume creation process for students, job seekers, and professionals by providing an intuitive and user-friendly tool that helps you craft personalized, visually appealing, and ATS-friendly resumes — without the need for design or formatting skills."
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            {/* app icon */}
          <img width={'40px'} src="https://freepngimg.com/thumb/cv/69666-cv.png" alt="Icon" />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1,fontFamily:"Solway",fontWeight:600 }}>
            <Link to={'/'} className='text-decoration-none text-light'>AI rBuilder</Link>
          </Typography>
          <Tooltip title={aboutContent}><Button color="inherit" className='fs-6' sx={{fontFamily:"Solway"}}>ABOUT US</Button></Tooltip>
          
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Header