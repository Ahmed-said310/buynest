import {Link} from 'react-router-dom';
import Product from '../components/products.jsx'
import iphone17 from '../assets/iphone17.jpeg'
import iphone15 from '../assets/iphone15.jpeg'
import iphone16 from '../assets/iphone16.jpeg'
import iphone14 from '../assets/iphone14.jpeg'
import Navigator from './navigation.jsx';
import { useNavigate } from 'react-router-dom';
export default function Home(){
    const navigate = useNavigate()
    function handle(){
        navigate('/shop');
    }
    return(
            <>
            <Navigator />
            <div className='products'>
                <Product link = {iphone17} name = 'iphone17' description = "the best selling of iphone 17 promax" boelean = {false}/>
                <Product link = {iphone16} name = 'iphone16' description = "the best selling of iphone 16 promax" boelean = {false}/>
                <Product link = {iphone15} name = 'iphone15' description = "the best selling of iphone 15 promax" boelean = {false}/>
                <Product link = {iphone14} name = 'iphone14' description = "the best selling of iphone 14 promax" boelean = {false}/>

            </div>
            <button onClick={handle}>Shop</button>
            </>
    )
}