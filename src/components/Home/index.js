import {Component} from 'react'

import TailSpin from 'react-loader-spinner'

import Header from '../Header'

import Course from '../Course'

import './index.css'

class Home extends Component {
  state = {isLoading: true, isSuccess: false, isFailed: false, coursesList: []}

  componentDidMount() {
    this.fetchApiDetails()
  }

  fetchApiDetails = async () => {
    const response = await fetch('https://apis.ccbp.in/te/courses')
    const data = await response.json()
    console.log(data)

    if (response.ok) {
      const updatedData = data.courses.map(each => ({
        id: each.id,
        name: each.name,
        logoUrl: each.logo_url,
      }))

      console.log(updatedData)
      this.setState({
        isLoading: false,
        isSuccess: true,
        isFailed: false,
        coursesList: updatedData,
      })
    } else {
      this.setState({isLoading: false, isSuccess: false, isFailed: true})
    }
  }

  render() {
    const {isLoading, isSuccess, isFailed, coursesList} = this.state
    return (
      <div>
        <Header />
        <div>
          {isLoading && (
            <div className="loader-spinner" data-testid="loader">
              <TailSpin
                color="#475569"
                height="80"
                width="80"
                ariaLabel="tail-spin-loading"
                radius="1"
                wrapperClass=""
                wrapperStyle={{}}
              />
            </div>
          )}

          {isSuccess && (
            <div>
              <h1 className="courses-heading">Courses</h1>
              <ul>
                {coursesList.map(each => (
                  <Course key={each.id} details={each} />
                ))}
              </ul>
            </div>
          )}

          {isFailed && (
            <div className="failed-container">
              <div>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
                  alt=" failure view"
                />
              </div>
              <h1 className="failure-heading">Oops! Something Went Wrong</h1>
              <p className="failure-info">
                We cannot seem to find the page you are looking for
              </p>
              <div>
                <button
                  className="retry-btn"
                  type="button"
                  onClick={this.fetchApiDetails}
                >
                  Retry
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }
}

export default Home