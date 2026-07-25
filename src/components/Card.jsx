import {Star} from 'lucide-react';  
import {Clock} from 'lucide-react';
import {IceCreamBowl} from 'lucide-react';  
import {ChefHat} from 'lucide-react';    

const Card = (props) => {
  return (
        <div className="card">
          <div className="top">
            <img src={props.Image} alt="" /> 
            <h5>{props.Name}</h5>
            <p>{props.Description}</p>
             <div className="top-left">
              <p><Star color="#ffd500" />
              Your Choice
              </p>              
             </div>
          </div>
          <div className="center">
            <p><Clock size={14} color="#050505" strokeWidth={1.5} />
            {props.Time}
            </p>
            <p><IceCreamBowl size={16} color="#050505" strokeWidth={1.5} />
            {props.Servings}
            </p>
            <p><ChefHat size={17} color="#050505" strokeWidth={1.5} />
            {props.Difficulty}
            </p>  
          </div>
          <div className="bottom">
            <div className="p-flex">
                <p className='p-right'>{props.Ingredients1}</p>
                <p className='p-center'>{props.Ingredients2}</p>
                <p className='p-left'>+8</p>
            </div>
            <button>Start Cooking</button>
          </div>
        </div>
  )
}

export default Card
