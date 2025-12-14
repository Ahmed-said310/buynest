import { useNavigate } from "react-router-dom"
export default function Navigator(){
    const navigate = useNavigate()
    function handle(){
        navigate('/')
    }
    return(
        <>
            <div className="home">
                <div className="banner">
                    <h1 onClick={handle} style={{cursor: "pointer"}}>buynest</h1>
                    <h3>World best shop for iphones</h3>
                </div>
            </div>
        </>
    )
}
