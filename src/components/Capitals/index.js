import {Component} from 'react'
import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

class Capitals extends Component {
  state = {
    selectedCapitalId: countryAndCapitalsList[0].id, // default: NEW_DELHI
  }

  onChangeCapital = event => {
    this.setState({selectedCapitalId: event.target.value})
  }

  getCountry = () => {
    const {selectedCapitalId} = this.state
    const selectedCapital = countryAndCapitalsList.find(
      each => each.id === selectedCapitalId,
    )
    return selectedCapital.country
  }

  render() {
    const {selectedCapitalId} = this.state
    const country = this.getCountry()

    return (
      <div className="capitals-container">
        <h1 className="heading">Countries And Capitals</h1>
        <div className="dropdown-container">
          <select
            value={selectedCapitalId}
            onChange={this.onChangeCapital}
            className="select"
          >
            {countryAndCapitalsList.map(each => (
              <option key={each.id} value={each.id}>
                {each.capitalDisplayText}
              </option>
            ))}
          </select>
          <p className="description">is capital of which country?</p>
        </div>
        <p className="country">{country}</p>
      </div>
    )
  }
}

export default Capitals
