import 'bootstrap/dist/css/bootstrap.min.css';
import NavigationBar from './components/NavigationBar';
import {Routes, Route} from 'react-router'
import Home from './pages/Home';
import AllLessons from './pages/AllLessons';
import CompletedLessons from './pages/CompletedLessons';
import Detail from './pages/Detail';
import AddLessons from './pages/AddLessons';
function App() {

  return (
   <>
   <NavigationBar/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/se123456/all-lessons' element={<AllLessons/>}/>
    <Route path='/se123456/completed-lessons' element={<CompletedLessons/>}/>
    <Route path='/se123456/lessons/:id' element={<Detail/>}/>
    <Route path='/se123456/add-lesson' element={<AddLessons/>}/>

   </Routes>
   </>
  )
}

export default App
