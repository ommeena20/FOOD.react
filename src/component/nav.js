import React from 'react'

const Nav = ({filteritem,uniquelist}) => {
  return (
     <div>
           <nav className="navbar">
             <div className="btn-group">
             {
                uniquelist.map((CURR)=>{
                  return(
                    <button className="btn-group__item" onClick={()=>filteritem(CURR)}>{CURR}</button>
                  )
                })
            }
          
             
            
             </div>
           </nav>  
           </div>
  );
};

export default Nav
