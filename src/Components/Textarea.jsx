import React, { useState } from 'react'

function Textarea() {

    const [text, setText] = useState("Enter Your Value...")

    function upper()
    {
        let newText = text.toUpperCase()
        setText(newText)
    }

    function lower()
    {
        let newText = text.toLowerCase()
        setText(newText)
    }

    function clear()
    {
        setText("")
    }

    return (
        <>
            <div className="container my-4">
                <div className="form-group">
                    <h1>Drop Your Text:</h1>
                    <textarea 
                        className="form-control" 
                        id="exampleFormControlTextarea1" 
                        rows="11"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    ></textarea>
                </div>

                <button onClick={upper} type="button" className="btn btn-primary mr-3">UpperCase</button>
                <button onClick={lower} type="button" className="btn btn-primary mr-3">LowerCase</button>
                <button onClick={clear} type="button" className="btn btn-primary mr-3">Clear</button>
            </div>


            <div className="container my-4">
                <h3>Preview</h3>

               <h3>
               <code>{text}</code>
                </h3>

                <b><i>{text.split(" ").length} Word & {text.length} Characters</i></b>

            </div>
        </>
    )
}

export default Textarea