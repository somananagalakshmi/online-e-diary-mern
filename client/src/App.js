import './App.css';
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Dashboard from './comp/Dashboard';
import Addcatle from './comp/Addcatle';
import Login from './comp/Login';
import Register from './comp/Register';
import Update from './comp/Update';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login/>}></Route>
          <Route path='/dashboard' element={<Dashboard />} ></Route>
          <Route path='/addCatle' element={<Addcatle />}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/register' element={<Register />}></Route>
          <Route path='/update' element={<Update />}></Route>
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
