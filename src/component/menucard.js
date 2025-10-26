import React from 'react'

const Menucard = ({menudata}) => {

return(
    <>
    <section className="main-card--cointainer">
      
    {menudata.map((curr)=>{
      const {id,name,category,image,description}=curr;
       return (
    <div>
       <div className="card-container" key={id}>
       <div className="card">
              <div className="card-body">
                  <span className="card-number card-circle subtle">{id}</span>
                  <span className="card-author subtle" style={{color:"red"}}>{category}</span>
                  <h2 className='card-title'>{name}</h2>
                  <span className="card-description subtle">
                 {description}</span>
                  <div className="card-read">Read

                  </div>
               <img src={image} alt="images"></img>
                  <span className='card-tag subtle'>Order now</span>

              </div>
            </div>
       </div>
  </div>
              );
    })}
</section>
    </>
    
);
      
}

export default Menucard
