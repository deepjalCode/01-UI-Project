import React from 'react'
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'
import 'remixicon/fonts/remixicon.css'

const App = () => {
  const users = [
    {
      imageUrl:'https://i.pinimg.com/1200x/77/cc/e9/77cce96f74894305f6d038bf6ddc5cb5.jpg',
      intro:'',
      color:'aquamarine',
      tags:'Satisfied'
    },
    {
      imageUrl:'https://i.pinimg.com/736x/34/da/e2/34dae2b1c9a2c38bfdc18bbb5a414149.jpg',
      intro:'',
      color:'crimson',
      tags:'Underserved'
    },
    {
      imageUrl:'https://i.pinimg.com/736x/6e/41/ac/6e41ac6f1b3afc59fb5d6099ce9bf374.jpg',
      intro:'',
      color:'cyan',
      tags:'Underbanked'
    },
    {
      imageUrl:'https://i.pinimg.com/736x/ca/8b/bb/ca8bbb8771bdd2f60b6098b6e1497a39.jpg',
      intro:'',
      color:'cornflowerblue',
      tags:'Satisfied'
    },
    {
      imageUrl:'https://i.pinimg.com/736x/e7/14/d3/e714d385eac4878dd1b5af4716335009.jpg',
      intro:'',
      color:'darkseagreen',
      tags:'Average'

    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App