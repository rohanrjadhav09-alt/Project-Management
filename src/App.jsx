
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProjectList from './component/ProjectList.jsx'
import ProjectForm from './component/ProjectForm.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ProjectList />} />
        <Route path='/project' element={<ProjectForm />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App