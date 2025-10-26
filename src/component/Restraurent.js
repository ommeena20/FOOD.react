import React, {useState} from 'react'
import './style.css'
import Nav from './nav.js'
import Menu from './menuapi.js'
import Menucard from "./menucard.js"
const Restraurent = () => {
  const unique=[
    ...new Set (Menu.map((element)=>{
    return  element.category;
  })
),"All"
];
console.log(unique)
const [menuData,setmenuData]=useState(Menu);
const[uniquelist]=useState(unique);

const filteritem=(argu)=>{
   if(argu==="All"){
          setmenuData(Menu);
          return;
        }
      let updater=Menu.filter((currenel)=>{
       
        return currenel.category===argu;
      });
      setmenuData(updater);
};

  return (
       <div>
        <Nav filteritem={filteritem} uniquelist={uniquelist} />
      <Menucard menudata={menuData}/>
        
    </div>
  )
}

export default Restraurent
