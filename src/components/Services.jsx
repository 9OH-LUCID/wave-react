import React from 'react'


const Services = (props) => {
  return (
    <div className='my-4'>
        <h2 className='text-center'>{props.title}</h2>
       <div className='d-flex container'>
            <div className="card mx-2">
                <img src={props.imageFour} className="card-img-top service-image" alt="service-image"/>
                <div className="card-body">
                    <h5 class="card-title">{props.bodyOne}</h5>
                    <p className="card-text">{props.textOne}</p>
                </div>
            </div>

            <div className="card mx-2">
                <img src={props.imageFive} className="card-img-top service-image" alt="service-image"/>
                <div className="card-body">
                    <h5 class="card-title">{props.bodyTwo}</h5>
                    <p className="card-text">{props.textTwo}</p>
                </div>
            </div>
            <div className="card mx-2">
                <img src={props.imageSix} className="card-img-top service-image" alt="service-image"/>
                <div className="card-body">
                    <h5 class="card-title">{props.bodyThree}</h5>
                    <p className="card-text">{props.textThree}</p>
                </div>
            </div>
       </div>
    </div>
  )
}

export default Services
