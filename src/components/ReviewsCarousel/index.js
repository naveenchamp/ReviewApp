import {Component} from 'react'
import './index.css'

class ReviewsCarousel extends Component {
  state = {
    currentIndex: 0,
  }

  onBackward = () => {
    this.setState(prevState => ({
      currentIndex:
        prevState.currentIndex === 0 ? 0 : prevState.currentIndex - 1,
    }))
  }

  onForward = () => {
    const {reviewsList} = this.props
    this.setState(prevState => ({
      currentIndex:
        prevState.currentIndex === reviewsList.length - 1
          ? reviewsList.length - 1
          : prevState.currentIndex + 1,
    }))
  }

  render() {
    const {reviewsList} = this.props
    const {currentIndex} = this.state
    const currentReview = reviewsList[currentIndex]

    return (
      <div className="carousel-container">
        <h1 className="heading">Reviews</h1>
        <div className="review-card">
          <button
            type="button"
            className="arrow-button"
            onClick={this.onBackward}
            data-testid="leftArrow"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
              alt="left arrow"
              className="arrow"
            />
          </button>

          <div className="review-content">
            <img
              src={currentReview.imgUrl}
              alt={currentReview.username}
              className="avatar"
            />
            <p className="username">{currentReview.username}</p>
            <p className="company">{currentReview.companyName}</p>
            <p className="description">{currentReview.description}</p>
          </div>

          <button
            type="button"
            className="arrow-button"
            onClick={this.onForward}
            data-testid="rightArrow"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
              alt="right arrow"
              className="arrow"
            />
          </button>
        </div>
      </div>
    )
  }
}

export default ReviewsCarousel
