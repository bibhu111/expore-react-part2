import './App.css'
import Counter from './counter';
import Team from './Team';
import Users from './Users';
import Friends from './Friends';

function App() {

  function handleClick(){
    alert(`Button Clicked`);
  }
  const handler2 = ()=>{
    alert(`Button2 clicked`);
  }

  function addtoFive(num){
    alert(num+5);
  }
  return (
    <>
      <h3>React Concepts 2</h3>
      <Friends></Friends>
      <Users></Users>
      <Team></Team>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handler2}>Click 2</button>
      <button onClick={()=>{alert(`third clicked`)}}>Third</button>
      <button onClick={()=>{addtoFive(4)}}>Add four</button>
    </>
  )
}

export default App
