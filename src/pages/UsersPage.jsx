import { useEffect, useState } from "react"
import UserCard from "../components/UserCard.jsx"

export default function UsersPage(){
  var [list, setList] = useState([])
  var [load, setLoad] = useState(true)
  var [err, setErr] = useState("")

  useEffect(function(){
    var ok = true

    setLoad(true)
    setErr("")

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(function(r){
        if(!r.ok) throw new Error("bad response")
        return r.json()
      })
      .then(function(data){
        if(!ok) return
        setList(data)
        setLoad(false)
      })
      .catch(function(e){
        if(!ok) return
        setErr("Failed to load users")
        setLoad(false)
      })

    return function(){ ok = false }
  }, [])

  if(load){
    return <div className="users-page__loading">Loading...</div>
  }

  if(err){
    return <div className="users-page__err">{err}</div>
  }

  return (
    <div className="users-page">
      <div className="users-page__grid">
        {list.map(function(u){
          return <UserCard key={u.id} user={u} />
        })}
      </div>
    </div>
  )
}
