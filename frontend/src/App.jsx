import React from 'react'
import signUp from './pages/signUp'
import signIn from './pages/signIn'

function App() {
  return (
    <Routes>
      <Route path='/signup' element={<signUp/>}/>
       <Route path='/signin' element={<signIn/>}/>
    </Routes>
  )
}

export default App