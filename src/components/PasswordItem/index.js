import './index.css'

const PasswordItem = props => {
  const {details, isShowPasswords, deletePassword} = props
  const {id, website, username, password} = details

  const initial = website[0] ? website[0].toUpperCase() : '?'

  const onDelete = () => {
    deletePassword(id)
  }

  return (
    <li className="password-item">
      <div className="initial-circle">{initial}</div>

      <div className="details">
        <p className="website">{website}</p>
        <p className="username">{username}</p>

        {isShowPasswords ? (
          <p className="password-text">{password}</p>
        ) : (
          <img
            className="stars-img"
            alt="stars"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
          />
        )}
      </div>

      <button
        className="delete-btn"
        type="button"
        data-testid="delete"
        onClick={onDelete}
      >
        <img
          alt="delete"
          className="delete-icon"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
        />
      </button>
    </li>
  )
}

export default PasswordItem
