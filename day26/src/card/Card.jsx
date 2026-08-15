import React from 'react'
import Button from './../components/Button';

const Card = ({name, email, btnNum}) => {
  return (
      <div className="card">
          <div className="card_content">
              <h2 className="card_name">{name}</h2>
              <p className="card_email">{email}</p>
              <Button name={btnNum} />
          </div>
      </div>
  )
}

export default Card
