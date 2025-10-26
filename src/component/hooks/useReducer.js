import { useReducer } from "react";

const UseReducer = () => {
  

    const reducer=(state,action)=>{
     if(action.type==="INCR"){
        state= state+1;
     }
     if(action.type==="DECR"){
        state=state-1;
     }
     return state;
     
    };
      const initialstate=10;
    const[state,dispatch]=useReducer(reducer,initialstate);


  return(
        <>
        <div className="center_div">
        <p>{state}</p>
        <div class="button2" onClick={()=>dispatch({type:"INCR"})}>
       INCR
        </div>

        <div class="button2"  onClick={()=>dispatch({type:"DECR"})}>
        DECR
        </div>
        </div>
        </>
      );
}

export default UseReducer
