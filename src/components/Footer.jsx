import React from 'react'
import { Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <>
            <div className="bg-secondary p-5">
                <div className="container ">
                    <div className="row w-100%">
                        <div className="col-md-4">
                            <Link to={'/'} style={{ textDecoration: "none" }}><p><img src="https://www.nicepng.com/png/full/121-1212173_warehouse-inven-warehouse-inventory-svg-png-icon-inventory.png"
                                width="50"
                                height="50"
                                alt='Logo'
                                className="d-inline-block  me-3"
                            /> <span className='fs-4 text-dark'>Product Inventory</span></p></Link>
                        </div>
                        <div className="col-md-4 ">
                            <h4 className=''>Links</h4>
                            <Link to={'/'} style={{ textDecoration: "none" }}>
                                <p className='mt-3 text-dark'>Home Page</p>
                            </Link >
                            <Link to={'/add'} style={{ textDecoration: "none" }}>
                                <p className='text-dark'>Add Products</p>
                            </Link>
                           
                        </div>
                        <div className="col-md-4">
                            <h4>Guides</h4>
                            <p>React</p>
                            <p>Bootstrap</p>
                            <p>Axios</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer