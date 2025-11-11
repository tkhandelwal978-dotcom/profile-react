import { Users } from 'lucide-react'
import { ChevronRight } from 'lucide-react'
import { Lock } from 'lucide-react'
import { Search } from 'lucide-react'
import { Settings } from 'lucide-react'
import { Info } from 'lucide-react'
import { Languages } from 'lucide-react'
import { LogOut } from 'lucide-react'

import logo1 from '../assets/logo1.jpg'

const Card2 = () => {
  return (
    <div className="card2">
                <div className="profile-me">
                  <img src={logo1} alt="120" />
                </div>
                <div className="heading">
                  <h1>Tanishq Khandelwal</h1>
                  <h4>@tk_tanishq</h4>
                  <p>Software Engineer</p>
                </div>
                <div className="icons">
                  <div className="icons-div">
                    <div className="icons-div-in">
                      <Users color="rgb(0, 166, 255)"/>
                      <h3>Group</h3>
                    </div>
                    <ChevronRight />
                  </div>
                  <div className="icons-div">
                  <div className="icons-div-in">
                    <Lock color="rgb(0, 166, 255)"/>
                    <h3>Privacy</h3>
                  </div>
                  <ChevronRight />
                  </div>
                  <div className="icons-div">
                  <div className="icons-div-in">
                    <Search color="rgb(0, 166, 255)"/>
                    <h3>Search profile</h3>
                  </div>
                  <ChevronRight />
                  </div>
                  <div className="icons-div">
                  <div className="icons-div-in">
                    <Settings color="rgb(0, 166, 255)"/>
                    <h3>Settings</h3>
                  </div>
                  <ChevronRight />
                  </div>
                  <div className="icons-div">
                  <div className="icons-div-in">
                    <Info color="rgb(0, 166, 255)"/>
                    <h3>About Us</h3>
                  </div>
                  <ChevronRight />
                  </div>
                  <div className="icons-div">
                  <div className="icons-div-in">
                    <Languages color="rgb(0, 166, 255)"/>
                    <h3>Language</h3>
                  </div>
                  <ChevronRight />
                  </div>
                </div>
                <div className="logout">
                    <div className="icons-div">
                        <div className="icons-div-in">
                            <LogOut color="rgb(0, 166, 255)"/>
                            <h3>Log Out</h3>
                        </div>
                        <ChevronRight />
                  </div>
                </div>
              </div>
  )
}

export default Card2
