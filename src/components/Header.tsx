import './Header.css'
import {useEffect, useState} from "react";

const Header = () => {
    const [name, setName] = useState<string>('T2512E');
    const [email, setEmail] = useState<string>('tienbeso@gmail.com');
    const[countNumber, setCountNumber] = useState<number>(0);

    const[text, setText] = useState<string>('');
    function demo(){
        // alert("Hello World!");
        setCountNumber(countNumber + 1);
    }

    useEffect(()=>{
        document.title = text || 'T2512E';
    }, [text]);

    return (
        <>
            <header>
                <h1>Welcome to react {name}</h1>
                <div>Email: {email}</div>
                <div>Count {countNumber}</div>
                <button onClick={demo}> click me pls</button>
            </header>
            <div>
                <input
                    type="text"
                    onChange={(e) => setText(e.target.value)}
                />
                <p>Giá trị hiện tại: {text}</p>
            </div>
        </>
    );
}
export default Header;