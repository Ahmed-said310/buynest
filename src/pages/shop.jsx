import Product from '../components/products.jsx'
import iphone17 from '../assets/iphone17.jpeg'
import iphone15 from '../assets/iphone15.jpeg'
import iphone16 from '../assets/iphone16.jpeg'
import iphone14 from '../assets/iphone14.jpeg'
import { useNavigate } from 'react-router-dom';
import Navigator from './navigation.jsx';
export default function Shop(){
    const navigate = useNavigate()

    function handle(){
        navigate('/');
    }
    return(
        <>
        <Navigator />
        <div className='products'>
            <h1>shop</h1>
                        <Product link = {iphone17} name = 'iphone17' description = "the best selling of iphone 17 promax" id={1} boelean = {true}/>
                        <Product link = {iphone16} name = 'iphone16' description = "the best selling of iphone 16 promax" id={2} boelean = {true}/>
                        <Product link = {iphone15} name = 'iphone15' description = "the best selling of iphone 15 promax" id={3} boelean = {true}/>
                        <Product link = {iphone14} name = 'iphone14' description = "the best selling of iphone 14 promax" id={4} boelean = {true}/>
        </div>
        
        <button onClick={handle}>Home</button>
        </>
    )
}