import './App.css';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import FIrst from './Component/First/FIrst';
import Second from './Component/Second/Second';
import Third from './Component/Third/Third';
import Fourth from './Component/Fourth/Fourth';
import Fifth from './Component/Fifth/Fifth';
import Header from './Component/Header/Header';
import Sixth from './Component/Sixth/Sixth';


function App() {
  return (
   <div>
    <BrowserRouter>
    <Routes>
      <Route path='/header' element={<Header/>}/>
      <Route path='/' element={<FIrst/>}/>
      <Route path='/second' element={<Second/>}/>
      <Route path='/third' element={<Third/>}/>
      <Route path='/fourth' element={<Fourth/>}/>
      <Route path='/fifth' element={<Fifth/>}/>
      <Route path='/sixth' element={<Sixth/>}/>
    </Routes>
    </BrowserRouter>
   </div>
  );
}

export default App;
