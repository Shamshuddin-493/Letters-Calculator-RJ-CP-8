// Write your code here.
import {Component} from 'react'

import './index.css'

class LettersCalculator extends Component {
  state = {count: 0}

  onLettersCount = () => {
    this.setState(prevState => ({count: prevState.count + 1}))
  }

  render() {
    const {count} = this.state
    return (
      <div>
        <div>
          <h1>Calculate the letters you Enter</h1>
          <label htmlFor="phrase">Enter the phrase</label>
          <input type="text" id="phrase" />
          <p>No. of letters: `{count}`</p>
        </div>
      </div>
    )
  }
}

export default LettersCalculator
