import React from 'react'
import {Bookmark} from 'lucide-react'

const Ccard = (props) => {


    
    
  return (
     <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button>Saved <Bookmark size={10} />  </button>
        </div>
        <div className="center">
            <h3>{props.company}<span>{props.dop}</span></h3>
            <h2>{props.post}</h2>
            <div className='centerlower'>
              <h4 className='h4left'>{props.tag1}</h4>
              <h4 className='h4right'>{props.tag2}</h4>
            </div>
        </div>
        <div className="bottom">
            
              <div>
                <h3>${props.wph}/hr</h3>
                <p>{props.location}</p>
              </div>
                <button>Apply now</button>
        </div>
      </div>
  )
}

export default Ccard
