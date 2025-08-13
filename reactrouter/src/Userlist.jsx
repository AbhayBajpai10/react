import React from 'react'
import { Link } from 'react-router'

function Userlist() {
    const data=[
        {id:1,name: 'Anil'},
        {id:2,name: 'Anwekjbl'},
        {id:3,name: 'Abhay'},
        {id:4,name: 'Awara'}
    ]
  return (
    <div>
      <h2>This is user page</h2> {
        data.map((it)=>(
            <div>
                <h4>
                    <Link to={"/users/"+it.id}>{it.name}</Link>
                </h4>
            </div>
        ))
      }
      <h2>This is page where user with name in url</h2> {
        data.map((it)=>(
            <div>
                <h4>
                    <Link to={"/users/"+it.id+"/"+it.name}>{it.name}</Link>
                </h4>
            </div>
        ))
      }
    </div>
  )
}

export default Userlist
