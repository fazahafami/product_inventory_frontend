import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            <Navbar bg='secondary' className='p-5'>
                <Container>
                    <Navbar.Brand as={Link} to={'/'}><img src="https://www.nicepng.com/png/full/121-1212173_warehouse-inven-warehouse-inventory-svg-png-icon-inventory.png"
                        width="50"
                        height="50"
                        alt='Logo'
                        className="d-inline-block  me-3"
                    />{' '}  Product Inventory</Navbar.Brand>
                    <Nav className='me-auto'>
                        <Nav.Link as={Link} to={'/'}>Home</Nav.Link>
                       <Nav.Link as={Link} to={'/add'} >Add Product</Nav.Link>
                      
                       </Nav>

                   
                </Container>

            </Navbar>

        </>
    )
}

export default Header