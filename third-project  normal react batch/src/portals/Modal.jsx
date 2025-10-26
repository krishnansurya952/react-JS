import React from "react";
import { createPortal } from "react-dom";

const Modal = (props) => {
    console.log(props);
    let {open , closeModal} = props 

    if(open == false) return null

    //! createPortal(children , DOMnode)
  return createPortal(
    <main>
      <h1>Hello , I'm from modal.</h1>
      <p>
        Lorem ipsum dolor sit. Nostrum enim 
        consequuntur vero blanditiis ad veritatis!
      </p>
      <button onClick={closeModal}>Close Modal</button>
    </main> , document.getElementById("portals")
  )
};

export default Modal;
