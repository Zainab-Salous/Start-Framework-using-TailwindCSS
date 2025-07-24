import avatar from '../assets/images/avataaars.svg';
import './Home.css';


export default function Home() {
    return (
        <div className="home-container p-5">
            <div className='mt-5 pt-5 '>

            <div className="home text-center">

            <img src={avatar} alt="Avatar" style={{maxWidth:"250px"}} />
            </div>
            <div className="home text-center">

                <h2 className='text-center text-uppercase text-white m-4 fs-1 fw-bolder'>start Framework</h2>
            </div>
            <div className='d-flex justify-content-center align-items-center mb-3'>

                <div className='first-line line bg-white me-3'>

                </div>
                <i className="fa-solid fa-star text-white fs-4 mx-2"></i>

                <div className='second-line line bg-white ms-3'>

            </div>

            </div>
            <p className='text-white text-center'>Graphic Artist - Web Designer - Illustrator</p>
            </div>
        </div>
    );
}