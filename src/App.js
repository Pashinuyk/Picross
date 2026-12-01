import './App.css'
import GameField from './components/GameField'
import LowerMenu from './components/LowerMenu';
import { useState } from 'react'

const num = 2

const App = (props) => {
      const [lvlNum, changeLvlNum] = useState(0)

      console.log('Starts rendering!')
      return (
        <div className='App'>
          <h2>Уровень {lvlNum+1}</h2>
          <GameField level={props.levels[lvlNum].content} />
          <LowerMenu lvlNum={lvlNum} maxLvl={props.levels.length} changer={changeLvlNum} />
        </div>
      );
    }

export default App;
