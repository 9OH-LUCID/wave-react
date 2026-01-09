import React from 'react'
import imageSeven from '../images/imageSeven.jpg'

const About = () => {
  return (
//    <div className='about-container text-light'>
//         <div className='container'>
//             <h2 className='text-center py-4'>About Us</h2>
//             <div className='d-flex'>
//                 <div className='mx-2'>
//                     <img src={imageSeven} alt="about-image" className='about-image' />
//                 </div>
//                 <div className='mx-2'>
//                     <h4>Thrilling &amp; Exciting Experience</h4>
//                     <p>
//                         Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta dolore odit odio commodi tempore repellat rerum molestiae harum laboriosam dolores?
//                         Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta dolore odit odio commodi tempore repellat rerum molestiae harum laboriosam dolores?
//                         Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta dolore odit odio commodi tempore repellat rerum molestiae harum laboriosam dolores?
//                     </p>
//                     <h4>Safety &amp; Health In check</h4>
//                     <p>
//                         Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta dolore odit odio commodi tempore repellat rerum molestiae harum laboriosam dolores?
//                         Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta dolore odit odio commodi tempore repellat rerum molestiae harum laboriosam dolores?
//                         Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta dolore odit odio commodi tempore repellat rerum molestiae harum laboriosam dolores?
//                         Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta dolore odit odio commodi tempore repellat rerum molestiae harum laboriosam dolores?
//                     </p>
//                 </div>
//             </div>
//         </div>
//    </div>
        <div className="about-container text-light">
  <div className="container">
    <h2 className="text-center py-4">About Us</h2>

    <div className="d-flex flex-column flex-md-row align-items-center">
      <div className="mx-2 mb-3 mb-md-0">
        <img
          src={imageSeven}
          alt="about-image"
          className="about-image"
        />
      </div>

      <div className="mx-2">
        <h4>Thrilling &amp; Exciting Experience</h4>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro
          at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta
          dolore odit odio commodi tempore repellat rerum molestiae harum
          laboriosam dolores?
        </p>

        <h4>Safety &amp; Health In Check</h4>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni porro
          at nesciunt quod perspiciatis suscipit, eius itaque veniam dicta
          dolore odit odio commodi tempore repellat rerum molestiae harum
          laboriosam dolores?
        </p>
      </div>
    </div>
  </div>
</div>

  )
}

export default About
