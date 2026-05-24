import React from 'react'

const Card = (props) => {
  return (
    <div className="card">
      <img
        src="https://images.unsplash.com/photo-1773332598451-8a0a59941912?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Card"
      />

      <div className="card-content">
        <h2>{props.user}</h2>

        <p>
          This is a simple React card component using JSX {props.age}.
        </p>

        <button>Read More</button>
      </div>
    </div>
  )
}

export default Card