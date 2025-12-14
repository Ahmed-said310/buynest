import {Link, useNavigate} from 'react-router-dom';
export default function Done(){
    const navigate = useNavigate()

    function handlehome(){
        navigate('/');
    }
    return(
        <>
        <h1 style={{textAlign: "center"}}>you are done</h1>
        <button onClick={handlehome}>Home</button>
        </>
        
    )
}