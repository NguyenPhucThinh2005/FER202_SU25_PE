import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router';

function NavigationBar() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link to={'/'} className='text-decoration-none mx-3'>Home</Link>
            <Link to={'/se123456/all-lessons'} className='text-decoration-none mx-3'>All Lessons</Link>
            <Link to={'/se123456/completed-lessons'} className='text-decoration-none mx-3'>Completed Lessons</Link>
           
          </Nav>
          <Nav className="me-auto">
            <Link to={'/se123456/add-lesson'} className='text-decoration-none mx-3'><Button variant='primary'>Create new lesson</Button></Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;