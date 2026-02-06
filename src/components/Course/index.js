import {Component} from 'react'

import {Link} from 'react-router-dom'

import './index.css'

class Course extends Component {
  render() {
    const {details} = this.props
    const {id, name, logoUrl} = details

    return (
      <Link to={`courses/${id}`}>
        <li className="list-items">
          <div>
            <img src={logoUrl} alt={name} />
          </div>
          <p className="LinkItems">{name}</p>
        </li>
      </Link>
    )
  }
}

export default Course