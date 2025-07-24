import './About.css';

export default function About() {
    return (
        <div className="about-container p-5">

            <div className='container text-center text-white m-5 p-5'>

            <h2 className='text-center text-uppercase text-white m-4 fs-1 fw-bolder'>about component</h2>
                <div className='d-flex justify-content-center align-items-center mb-3'>

                <div className='first-line line bg-white me-3'>

                </div>
                <i className="fa-solid fa-star text-white fs-4 mx-2"></i>

                <div className='second-line line bg-white ms-3'>

            </div>
            </div>
            <div className="about text-center d-flex col row justify-content-around align-items-center">

            <p className='text-start col-md-5 '>
Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.            </p>
            <p className='text-start col-md-5 '>
Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.            </p>
            </div>
            </div>
        </div>
    );
}