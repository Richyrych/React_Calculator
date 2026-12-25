import Display from './Display.jsx'
import Button from './Button.jsx'

export default function Frame() {
    return(
        <div className="frame">This is the Frame component
        <Display />
        <div className='numpad'>
            <Button label='7' />
            <Button label='8' />
            <Button label='9' />
            <Button label='+' />
            <Button label='4' />
            <Button label='5' />
            <Button label='6' />
            <Button label='-' />
            <Button label='1' />
            <Button label='2' />
            <Button label='3' />
            <Button label='*' />
            <Button label='0' />
            <Button label='.' />
            <Button label='=' />
            <Button label='/' />
            <Button label='C' />
        </div>
        
        </div>
    )
}