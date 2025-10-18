
import { useEffect, useState } from 'react'
import {createStore} from 'redux'

const reducer=(state={count:0},action)=>{
  switch(action.type){
    case "increment":
      return {count:state.count+1}
      case "decrement" :
        return {count:state.count-1}
        case "reset":
          return {count:0}
          default:
            return state
  }

}

const store = createStore(reducer);
function App(){
  const [count,setcount]=useState(store.getState().count)
  useEffect(()=>{
    const unsubscribe=store.subscribe(()=>{
      setcount(store.getState().count)
    })
    return unsubscribe
  },[])
  return(
    <div style={{textAlign:"center"}}>
      <h1>{count}</h1>
      <div style={{textAlign:"center"}}>
      <button onClick={()=>store.dispatch({type:"increment"})}>+</button>
      <button onClick={()=>store.dispatch({type:"decrement"})}>-</button>
      <button onClick={()=>store.dispatch({type:"reset"})}>*</button>
      </div>
    </div>
  )
}

export default App