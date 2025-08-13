import React from 'react'



export default function Header(props) {
  console.log(props.email)
  return (
    <div>
        <h1>This is header Section {props.email}</h1>
    </div>
  )
}