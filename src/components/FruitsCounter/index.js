// Write your code here
import './index.css'

import {Component} from 'react'

class FruitsCounter extends Component {
  state = {mango: 0, banana: 0}

  addMango = () => {
    this.setState(prevState => ({mango: prevState.mango + 1}))
  }

  addBanana = () => {
    this.setState(prevState => ({banana: prevState.banana + 1}))
  }

  render() {
    const {mango, banana} = this.state
    return (
      <div className="fruits-main-container">
        <div className="fruits-white-card-container">
          <h1>
            Bob ate {mango} mangoes {banana} bananas
          </h1>
          <div className="fruits-sub-card-container">
            <div className="mango-card">
              <img
                className="image"
                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
                alt="mango"
              />
              <button onClick={this.addMango} type="button" className="button">
                Eat Mango
              </button>
            </div>
            <div className="mango-card">
              <img
                className="image"
                src="https://assets.ccbp.in/frontend/react-js/banana-img.png "
                alt="banana"
              />
              <button onClick={this.addBanana} type="button" className="button">
                Eat Banana
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default FruitsCounter
