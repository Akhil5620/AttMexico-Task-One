import React from 'react';
import { Navbar, Nav, NavDropdown, Container, Badge } from 'react-bootstrap';

const Navigation=()=>{

    return(
        <Navbar bg="dark" variant="dark" expand="lg" className="bg-gradient">
        <Container fluid>
            <Navbar.Brand>
              <i className="bi bi-file-earmark-text me-2"></i>
              MEGA
            </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav"> 
          <Nav className="me-auto">
          </Nav>   
            <Nav>
              <NavDropdown 
                title={
                  <span>
                    <i className="bi bi-person-circle me-1"></i>
                       User
                  </span>
                } 
                align="end"
                style={{ zIndex: 9999 }}
              >
                <NavDropdown.Item disabled>
                  <small className="text-muted">
                    Signed in as <strong>User</strong>
                  </small>
                </NavDropdown.Item>
                <NavDropdown.Item disabled>
                  <small className="text-muted">
                    Role:
                  </small>
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item>
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Sign Out
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    )
}

export default Navigation;