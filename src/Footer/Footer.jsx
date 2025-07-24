import"./Footer.css"


export default function Footer(){

    return(
        <>
        <footer className="text-center text-lg-start">
       <div className="footer-container">
             <div className="footer-upper d-flex justify-content-center align-items-center text-center flex-column flex-md-row row-gap-3">
                <div className="d-flex  flex-column col-12 col-md-4 ">
                    <h3>LOCATION</h3>
                    <p>2215 John Daniel Drive</p>
                    <p>Clark, MO 65243</p>
                </div>
                <div className="d-flex text-center justify-content-center align-items-center flex-column col-12 col-md-4">
                    <h3>AROUND THE WEB</h3>
                    <div className="icons w-50">
                        <div className="icon">
                       <i className="bi bi-facebook"></i>
                       </div>
                       <div className="icon">

                           <i className="bi bi-twitter"></i>
                       </div>
                        
                        <div className="icon">
                            
                            <i className="bi bi-linkedin"></i>
                        </div>
                       
                      <div className="icon">

                            <i className="bi bi-globe"></i>
                      </div>
                       
                    </div>
                </div>
                <div className="d-flex flex-column col-12 col-md-4">
                    <h3>ABOUT FREELANCER</h3>
                    <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                    </div>
            </div>


       </div>
            <div className="footer-copyright text-center p-3" >
                Copyright © Your Website 2021
            </div>
        </footer>
        </>
    )
}