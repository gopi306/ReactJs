import { Fragment, useState } from 'react'



import './App.css'
import DataFetch from './Hooks/UseReducer/DataFetch';
// import Reducer from './components/Reducer';
// import Index from './Hooks/UseReducer/Index';
// import WindowWidth from './components/WindowWidth';
// import Counter from './components/Counter';
// import UserId from './components/UserId';
// import UpdatingTime from './components/UpdatingTime'
// import ListsItems from './components/ListsItems'
// import DataFeatcher from './components/DataFeatcher'

function App() {
  const [count, setCount] = useState(0);

  return (
    <Fragment>
    
  <h1>  Hello Vite-React</h1>



{/* <Reducer />
 */}

 {/* <Index /> */}

 <DataFetch />
    </Fragment>
  )
}

export default App
