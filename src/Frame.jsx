import Display from './Display.jsx'
import Button from './Button.jsx'
import { useState } from "react";
import { calculateResult } from './calc_logic.js';
import { clearCache } from './calc_logic.js';

export default function Frame() {

    const [expression, setExpression] = useState('');

    const appendToExpression = (val) => {
        setExpression(prev => prev + val)
    }

    return(
        <div className="frame">
        <Display value={expression}/>
        <div className='numpad'>
            <Button label='7' onPress={() => appendToExpression('7')} />
            <Button label='8' onPress={() => appendToExpression('8')} />
            <Button label='9' onPress={() => appendToExpression('9')} />
            <Button label='+' onPress={() => appendToExpression('+')} />
            <Button label='4' onPress={() => appendToExpression('4')} />
            <Button label='5' onPress={() => appendToExpression('5')} />
            <Button label='6' onPress={() => appendToExpression('6')} />
            <Button label='-' onPress={() => appendToExpression('-')} />
            <Button label='1' onPress={() => appendToExpression('1')} />
            <Button label='2' onPress={() => appendToExpression('2')} />
            <Button label='3' onPress={() => appendToExpression('3')} />
            <Button label='*' onPress={() => appendToExpression('*')} />
            <Button label='0' onPress={() => appendToExpression('0')} />
            <Button label='.' onPress={() => appendToExpression('.')} />
            <Button label='=' onPress={() => setExpression(String(calculateResult(expression)))} />
            <Button label='/' onPress={() => appendToExpression('/')} />
            <Button label='CE' onPress={() => setExpression('')} />
        </div>
        
        </div>
    )
}