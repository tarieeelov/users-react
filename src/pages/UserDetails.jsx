import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

export default function UserDetails(){
  var p = useParams()
  var id = p.id

  var [u, setU] = useState(null)
  var [load, setLoad] = useState(true)
  var [err, setErr] = useState("")

  useEffect(function(){
    var ok = true
    setLoad(true)
    setErr("")
    setU(null)

    fetch("https://jsonplaceholder.typicode.com/users/" + id)
      .then(function(r){
        if(!r.ok) throw new Error("bad response")
        return r.json()
      })
      .then(function(data){
        if(!ok) return
        setU(data)
        setLoad(false)
      })
      .catch(function(e){
        if(!ok) return
        setErr("Failed to load user")
        setLoad(false)
      })

    return function(){ ok = false }
  }, [id])

  if(load){
    return <div className="user-details__loading">Loading...</div>
  }

  if(err){
    return <div className="user-details__err">{err}</div>
  }

  if(!u){
    return <div className="user-details__err">No data</div>
  }

  var comp = u.company && u.company.name ? u.company.name : ""
  var city = u.address && u.address.city ? u.address.city : ""

  return (
    <div className="user-details">
      <Link className="user-details__back" to="/users">← Back</Link>

      <h2 className="user-details__ttl">{u.name}</h2>

      <div className="user-details__list">
        <div className="user-details__item">
          <p className="user-details__k">id</p>
          <p className="user-details__v">{u.id}</p>
        </div>

        <div className="user-details__item">
          <p className="user-details__k">username</p>
          <p className="user-details__v">{u.username}</p>
        </div>

        <div className="user-details__item">
          <p className="user-details__k">email</p>
          <p className="user-details__v">{u.email}</p>
        </div>

        <div className="user-details__item">
          <p className="user-details__k">phone</p>
          <p className="user-details__v">{u.phone}</p>
        </div>

        <div className="user-details__item">
          <p className="user-details__k">website</p>
          <p className="user-details__v">{u.website}</p>
        </div>

        <div className="user-details__item">
          <p className="user-details__k">company.name</p>
          <p className="user-details__v">{comp}</p>
        </div>

        <div className="user-details__item">
          <p className="user-details__k">address.city</p>
          <p className="user-details__v">{city}</p>
        </div>
      </div>
    </div>
  )
}
