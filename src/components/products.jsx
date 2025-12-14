import { useParams, useNavigate } from "react-router";
export default function Product(props){
    const productid = props.id;
    const {id} = useParams()
    const navigate = useNavigate()
    function goshop(){
        navigate(`/products/${productid}`)
    }
    let btn = props.boelean
    return(
        <div className="components">
            <h3>{props.name}</h3>
            <img src={props.link}/>
            <h5>{props.description}</h5>
            {props.boelean?<button onClick={goshop}>Buy now</button> : null}
        </div>
    )
}