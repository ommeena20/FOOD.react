 import React from 'react'
 import './todo.css'
 import { useState ,} from 'react'
const Todo = () => {
const[inputdata,setinputdata]=useState("");
const[newdata,setnewdata]=useState([]);
const[edit,setedit]=useState("");
const [toggle,setoggle]=useState(false);
console.log(edit);
const edititem=(indx)=>{
       const todoedit=newdata.find((curr)=>{
            return curr.id===indx
       });
       setinputdata(todoedit.name)
       setedit(indx);
       setoggle(true);
}

const update=()=>{
   if(!inputdata){
    alert("fill the data");
   }
   else if(inputdata && toggle){
     setnewdata(
      newdata.map((curr)=>{
        if(curr.id===edit){
          return{...curr,name:inputdata}
        }
        return curr;
      })
     )
   }
   
   else{
    const mydata={
      id:new Date().getTime().toString(),
      name:inputdata,
    }
    setnewdata([...newdata,mydata]);
    setinputdata("");
   }
};

const deleteitem=(id)=>{
const upditem=newdata.filter((currenel)=>{
   return  currenel.id!==id;
});
setnewdata(upditem);
};

const removeall=()=>{
  setnewdata([]);
}
  return (
    
    <div>
      <div className="main-div">
              <div className="child-div">
                <figure>
                    <img src="./images/todo.svg" alt="todologo"></img>
                    <figcaption>Add your list here</figcaption>
                    </figure>
                  <div className='addItems'>
                    <input
                    type='text'
                    placeholder='✍️ Add tyou item'
                    className='form-control' onChange={(event)=>setinputdata(event.target.value)} />
               {
                toggle?(
                  <i className="far fa-edit add-btn" onClick={update} />
                ):
                (
                        <i className="fa fa-plus add-btn" onClick={update} />
                )
               }
                  </div>
                

                  <div className='showItems'>
                       {
                         newdata.map((curren)=>{
                          return(
                           <div className='eachItem' key={curren.id}>
                            <h3>{curren.name}</h3>
                            <div className='todo-btn'>
                              <i className="far fa-edit add-btn"onClick={()=>edititem(curren.id)} />
                               <i className="far fa-trash-alt add-btn" onClick={()=>deleteitem(curren.id)}/>
                            </div>
                        </div>
                          );
                         })}
                      
                  </div>





                  <div className='showItems'>
                    <button className='btn effect04' data-sm-link-text onClick={removeall}><span>CHECK LIST</span></button>
                  </div>
      </div>
    </div>
    </div>
  )
}

export default  Todo
