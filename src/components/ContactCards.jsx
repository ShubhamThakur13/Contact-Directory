import React from 'react'
import pic from '../assets/pix.jpg'

const ContactCards = (props) => {
  return (
    <div className='card w-100 bg-[#89CC49] h-50 mt-3 rounded-4xl'>
        <div className="subcards w-100 bg-[#232321] h-40 rounded-4xl">
            <div className="top p-3.5 text-[#9E9E9C] flex justify-between">
                <div className="left">
                    <p>UX Designer</p>
                </div>

                <div className="right">
                    <p>5:45</p>
                </div>
            </div>

            <div className="middle flex p-5 gap-3 items-center">
                <div className="left">
                    <img src={pic} alt="" className='w-10 object-cover object-center rounded-full'/>
                </div>

                <div className="right text-white">
                    <h2>{props.user}</h2>

                    <div className="sub flex items-center">
                        <i class="ri-checkbox-blank-circle-fill text-[#89CC49] text-xs"></i>
                                            <p className='text-[#9E9E9C]'> Avilable for Work</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="contact flex justify-center items-center">
            <p className='text-white text-center'>Contact: 9999999999</p>
        </div>
    </div>
  )
}

export default ContactCards
