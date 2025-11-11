import { House } from 'lucide-react'
import { User } from 'lucide-react'
import { Mails } from 'lucide-react'
import { Users } from 'lucide-react'

import logo from "../assets/logo.jpg";


const Card1 = () => {
  return (
    <div className="card1">
        <div className="profile-me">
          <img src={logo} alt="" />
        </div>
        <div className="heading">
          <h1>Tanishq Khandelwal</h1>
          <h4>@tk_tanishq</h4>
          <p>Software Engineer</p>
          <button>Follow</button>
        </div>
        <div className="data">
          <div className="data-in">
            <h1>50</h1>
            <p>Post</p>
          </div>
          <div className="data-in">
            <h1>80</h1>
            <p>Photos</p>
          </div>
          <div className="data-in">
            <h1>5K</h1>
            <p>Followers</p>
          </div>
          <div className="data-in">
            <h1>12K</h1>
            <p>Following</p>
          </div>
        </div>
        <div className="details">
          <div className="first">
            <h2>Post</h2>
          </div>
          <div className="second">
            <h2>Details</h2>
          </div>
        </div>
        <div className="content">
          <div className="content1">
            <img src={logo} alt="" />
            <div className="content-in">
              <h6>Tanishq Khandelwal</h6>
              <h4>03:56 pm</h4>
            </div>
          </div>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsa, repellat?</p>
        </div>
        <div className="footer">
          <House />
          <User />
          <Mails />
          <Users />
          <img src={logo} alt="" />
        </div>
      </div>
  )
}

export default Card1
