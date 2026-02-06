function Page2() {
    return (
        <>
            <nav className='navbar navbar-expand-lg navbar-light bg-light'>
                <div className="container-fluid">
                    <a className="navbar-brand" href='#'>Wongnai</a>

                    <button 
                        className="navbar-toggler" 
                        type='button' 
                        data-bs-toggle='collapse'
                        data-bs-target='#navbar001'>
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id='navbar001'>
                        <ul className='navbar-nav ms-auto'>
                            <li className="nav-item active">
                                <a className="nav-link" href='#'>Home</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href='#'>Profile</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href='#'>Contact</a>
                            </li>

                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" 
                                    href='#' 
                                    id='navbarDropdown' 
                                    role='button' 
                                    data-bs-toggle='dropdown'
                                    aria-bs-haspopup='true'
                                    aria-expanded='false'>Extras</a>
                                <div className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                                    <a className="dropdown-item" href='#'>Action1</a>
                                    <a className="dropdown-item" href='#'>Action2</a>
                                    <div className="dropdown-divider"></div>
                                    <a className="dropdown-item" href='#'>Something else</a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            <div className="container mt-4">
                { /* g- prefix stands for a card distance */}
                <div className="row g-4">

                    <div className="col-md-6 col-lg-4">
                        <div className="card shadow-sm">
                            { /* p- prefix stands for a content padding distance */}
                            <div className="card-body p-4">
                                <h5><i className="bi bi-speedometer2"></i> Dashboard</h5>
                                <p>ข้อมูลระบบ</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6 col-lg-4">
                        <div className="card shadow-sm">
                            { /* p- prefix stands for a content padding distance */}
                            <div className="card-body p-4">
                                <h5><i className="bi bi-people"></i> Users</h5>
                                <p>ข้อมูลผู้ใช้</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6 col-lg-4">
                        <div className="card shadow-sm">
                            { /* p- prefix stands for a content padding distance */}
                            <div className="card-body p-4">
                                <h5><i className="bi bi-gear"></i> Settings</h5>
                                <p>การตั้งค่าระบบ</p>
                            </div>
                        </div>
                    </div>                    

                </div>
            </div>
        </>
    )
}

export default Page2;