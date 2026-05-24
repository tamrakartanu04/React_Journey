import React from 'react'
import Card from './components/Card.jsx'

const App = () => {
  return (
    <div className='card-container'>
      <Card user='Tanu' age={20}/>
      <Card user='Sanu'/>
      <Card user='heart'/>
      <Card user='yeahh'/>
    </div>
  )
}

export default App
