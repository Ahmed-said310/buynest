import {Routes, Route} from 'react-router-dom'
import Home from './pages/home';
import Shop from './pages/shop';
import Cart from './pages/cart';
import Done from './pages/don';
export default function App(){
    return(
        <>
        <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/shop' element={<Shop />}/>
            <Route path='/products/:id' element={<Cart />}/>
            <Route path='/Done' element = {<Done />}/>
        </Routes>
        </>
    )
}