import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Switch} from 'wouter'

import {Navbar} from './components/Navbar'
import  { Home, Cards, Clan }  from './pages'
import ClanDetail from './pages/ClanDetail'
import CardDetail from './pages/CardsDetail'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar>
        <Switch>
          <Route path='/' component={Home} />
          <Route path='/Cards' component={Cards} />
          <Route path='/clan' component={Clan} />
          <Route path='/clan/:clanName' component={ClanDetail} />
          <Route path='/clan/:clanName/:cardName' component={CardDetail} />
        </Switch>
      </Navbar>
    </>
  )
}

export default App
