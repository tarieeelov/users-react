import { Link, useNavigate } from "react-router-dom"

export default function UserCard(props){
  var u = props.user
  var nav = useNavigate()

  function go(){
    nav("/users/" + u.id)
  }

  return (
    <div className="user-card" onClick={go} role="button" tabIndex={0}>
      <h3 className="user-card__name">{u.name}</h3>

      <p className="user-card__row"><span className="user-card__lbl">username:</span> {u.username}</p>
      <p className="user-card__row"><span className="user-card__lbl">email:</span> {u.email}</p>
      <p className="user-card__row"><span className="user-card__lbl">phone:</span> {u.phone}</p>

      <Link className="user-card__btn" to={"/users/" + u.id} onClick={function(e){ e.stopPropagation() }}>
        Подробнее
      </Link>
    </div>
  )
}
