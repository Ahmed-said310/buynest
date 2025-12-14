import { useNavigate, useParams } from "react-router"
import Product from "../components/products"
// Ku dar kuwan si la mid ah sida aad uga samaysay Home.jsx ama Shop.jsx
import iphone17 from '../assets/iphone17.jpeg'
import iphone16 from '../assets/iphone16.jpeg'
import iphone15 from '../assets/iphone15.jpeg'
import iphone14 from '../assets/iphone14.jpeg'
import Navigator from "./navigation"
export default function Cart(){
    const products = [
        {name: "iphone17", id:1},
        {name: "iphone16", id:2},
        {name: "iphone15", id:3},
        {name: "iphone14", id:4}
    ]
    const navigate = useNavigate();
    const {id} = useParams()
    const prodid = parseInt(id);
    const filtered = products.find(product => product.id === prodid)
    function sendemail(){
        navigate('/Done');
    }
    if(!filtered){
        return <p>not found yet</p>
    }
    if(filtered.id === 1){
        return <>
        <Navigator/>
        <div className="product-detail-layout">
        <Product link = {iphone17} name = 'iphone17' description = "the best selling of iphone 17 promax" boelean = {false}/>
        <button onClick={sendemail}>Send email</button>
        </div>
        </>
    }
    if(filtered.id === 2){
        return <>
        <Navigator />
        <div className="product-detail-layout">
        <Product link = {iphone16} name = 'iphone16' description = "the best selling of iphone 16 promax"  boelean = {false}/>
        <button onClick={sendemail}>Send email</button>
        </div>
        </>
    }
    if(filtered.id === 3){
        return <>
        <Navigator />
        <div className="product-detail-layout">
        <Product link = {iphone15} name = 'iphone15' description = "the best selling of iphone 15 promax" boelean = {false}/>
        <button onClick={sendemail}>Send email</button>
        </div>
        </>
    }
    if(filtered.id === 4){
        return <>
        <Navigator />
        <div className="product-detail-layout">
        <Product link = {iphone14} name = 'iphone14' description = "the best selling of iphone 14 promax" boelean = {false}/>
        <button onClick={sendemail}>Send email</button>
        </div>
        </>
        
    }
}