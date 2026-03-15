import React from "react";

function App1(){
    const clicked = (e,firstname) => {
        console.log("button clicked",e);
    }
    return(
        <section>
            <button className="button" onClick={function(e){
                return clicked(e,"Roopsri");
            }}>click me!</button>
        </section>
    )
}

export default App1;