import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

class PasswordManager extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    searchInput: '',
    isShowPasswords: false,
    passwordsList: [],
  }

  onChangeWebsite = event => {
    this.setState({website: event.target.value})
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  toggleShowPasswords = () => {
    this.setState(prev => ({isShowPasswords: !prev.isShowPasswords}))
  }

  onAddPassword = event => {
    event.preventDefault()
    const {website, username, password} = this.state

    const newPassword = {
      id: uuidv4(),
      website,
      username,
      password,
    }

    this.setState(prev => ({
      passwordsList: [...prev.passwordsList, newPassword],
      website: '',
      username: '',
      password: '',
    }))
  }

  deletePassword = id => {
    const {passwordsList} = this.state
    const filteredList = passwordsList.filter(each => each.id !== id)
    this.setState({passwordsList: filteredList})
  }

  render() {
    const {
      website,
      username,
      password,
      searchInput,
      isShowPasswords,
      passwordsList,
    } = this.state

    const searchResults = passwordsList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="bg-container">
        <img
          className="header-logo"
          alt="app logo"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
        />

        <div className="form-container">
          <form className="form-box" onSubmit={this.onAddPassword}>
            <h1 className="form-title">Add New Password</h1>

            <div className="input-group">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png "
                alt="website"
                className="input-logo"
              />
              <input
                type="text"
                value={website}
                onChange={this.onChangeWebsite}
                placeholder="Enter Website"
              />
            </div>

            <div className="input-group">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png "
                alt="username"
                className="input-logo"
              />
              <input
                type="text"
                value={username}
                onChange={this.onChangeUsername}
                placeholder="Enter Username"
              />
            </div>

            <div className="input-group">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png "
                alt="password"
                className="input-logo"
              />
              <input
                type="password"
                value={password}
                onChange={this.onChangePassword}
                placeholder="Enter Password"
              />
            </div>

            <div className="add-btn-div">
              <button type="submit" className="add-btn">
                Add
              </button>
            </div>
          </form>

          <img
            className="password-manager-img"
            alt="password manager"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
          />
        </div>

        <div className="passwords-section">
          <div className="header-row">
            <h1 className="passwords-title">
              Your Passwords{' '}
              <span className="count">{searchResults.length}</span>
            </h1>

            <div className="search-box">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt=" search"
              />
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={this.onChangeSearch}
                className="search-box-input"
              />
            </div>
          </div>

          <div className="checkbox-row">
            <input
              id="showPasswords"
              type="checkbox"
              onChange={this.toggleShowPasswords}
              className="checkbox-input"
            />
            <label className="label" htmlFor="showPasswords">
              Show Passwords
            </label>
          </div>

          {searchResults.length === 0 ? (
            <div className="no-passwords">
              <img
                alt="no passwords"
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                className="no-passwords-image"
              />
              <p>No Passwords</p>
            </div>
          ) : (
            <ul className="password-items-list">
              {searchResults.map(each => (
                <PasswordItem
                  key={each.id}
                  details={each}
                  deletePassword={this.deletePassword}
                  isShowPasswords={isShowPasswords}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default PasswordManager
