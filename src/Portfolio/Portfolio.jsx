import './Portfolio.css'
import { useState } from 'react';
import porto1 from '../assets/images/poert1.png';
import porto2 from '../assets/images/port2.png';
import porto3 from '../assets/images/port3.png';

export default function Portfolio() {
    const portfolioImages = [porto1, porto2, porto3, porto1, porto2, porto3];
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <div className="portfolio-container p-5">
            <div className='container text-center m-5 p-5'>
                <h2 className='text-uppercase m-4 fs-1 fw-bolder'>portfolio component</h2>

                <div className='d-flex justify-content-center align-items-center mb-3'>
                    <div className='first-line line me-3'></div>
                    <i className="fa-solid fa-star fs-4 mx-2"></i>
                    <div className='second-line line ms-3'></div>
                </div>

                <div className="portfolio row g-5 mb-5">
                    {portfolioImages.map((img, index) => (
                        <div className='portfolio-item col-md-6 col-lg-4 position-relative text-center ' key={index} data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={() => setSelectedImage(img)} >
                            <div className='portfolio-item-image position-relative '>

                            <img src={img} alt={`Project thumbnail ${index + 1}`} className='img-fluid rounded' />
                            <div className='portfolio-item-icon position-absolute h-100 w-100 d-flex justify-content-center align-items-center rounded'>
                                <i className="fa-solid fa-plus fa-3x text-white"></i>
                            </div>
                            </div>
                        </div>
                    ))}
                </div>
                 <div
          className="modal fade"
          id="exampleModal"
          tabIndex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered modal-md">
            <div className="modal-content">
              {selectedImage && (
                <img src={selectedImage} alt="Project detail" className="img-fluid" />
              )}
            </div>
  </div>
</div>
            </div>
        </div>
    );
}
