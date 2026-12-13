"use strict";

import { StickySaveData, NotesClass } from "./sticky-notes.js";
import { getMaxZIndex, queueSave } from "./util.js";

const notes = new NotesClass();

// create clear button
let clearBtn = document.getElementById("clear"); 
clearBtn.style.zIndex = 100;
clearBtn.style.display = "none";
clearBtn.addEventListener("click", _ => {
    notes.clear();
    // hide the button
    clearBtn.style.animationName = "slide-out";
    setTimeout(()=>clearBtn.style.display = "none", 900);
});


document.addEventListener("savenotes", _ => {
    localStorage.setItem("notes", JSON.stringify(notes.list));
});

// create new sticky note on right click (on the background)
document.addEventListener("contextmenu", ev => {
    if (ev.target.name !== "stickyNote") {
        ev.preventDefault();
        let s = new StickySaveData();
        s.saveToDocument(notes);
        notes.list.push(s);
        queueSave();
    }
});

// make the clear button slide in 
document.addEventListener("slideclearbuttonin", ev => {
    
    clearBtn.style.animationName = "slide-in";
    clearBtn.style.display = "block"; 
});

// ... slide out
document.addEventListener("slideclearbuttonout", ev => {
    clearBtn.style.animationName = "slide-out";
    setTimeout(()=>clearBtn.style.display = "none", 900);
});

notes.load();

