
import { Bookmark } from "lucide-react";
function Card(props){
    return(
    
        <div className= "card">
            <div>
                <div className="top">
                <img src={props.img} alt="image"></img>
                <button>save <Bookmark size={10}/></button>
            </div>
            <div className="center">
                <h3>{props.name}<span>{props.date}</span></h3>
                <h2>{props.postion}</h2>
                <div className="tags">
                    <h4>{props.tag1}</h4>
                    <h4>{props.tag2}</h4>
                </div>
            </div>
            </div>
            
            <div className="bottom">
                <div>
                    <h3>{props.salary}</h3>
                    <p>{props.city}</p>
                </div>
                <button>Apply</button>
            </div>
            
        </div>
 
    )
}export default Card;