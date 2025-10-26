import { useEffect, useState } from "react";
import './style.css'
const Usestate=()=>{
    const value=10;
    const[initial,setfinal]=useState(value);

    useEffect(()=>{
        document.title=`chats(${initial})`
    });
      return(
        <>
        <div className="center_div">
        <p>{initial}</p>
        <div class="button2" onClick={()=>setfinal(initial+1)
        }>
        HOVER ME
        </div>

        <div class="button2"  onClick={()=> (initial>0?setfinal(initial-1):setfinal(0))}>
        HOVER ME
        </div>
        </div>
        </>
      );
};
export default Usestate;