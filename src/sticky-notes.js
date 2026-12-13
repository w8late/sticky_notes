import * as Color from "./note-color.js";
import { addDragListeners, queueSave } from "./util.js";

export class StickySaveData {
    constructor() {
        this.styleLeft = `${Math.random() * (window.innerWidth-150)}px`;
        this.styleTop = `${Math.random() * (window.innerHeight-150)}px`;
        this.value = "";
    }

    static fromJSON(jsonRepr) {
        let s = new StickySaveData();
        s.styleLeft = jsonRepr.styleLeft;
        s.styleTop = jsonRepr.styleTop;
        s.value = jsonRepr.value;
        return s;
    }

    saveToDocument(notes) {
        // create textArea node from save data, and add it to the document
        const color = Color.randomColor();
        let textArea = document.createElement("textarea");
        textArea.name = "stickyNote";
        textArea.classList.add("note");
        textArea.placeholder = "Type your notes here!"
        this.copyToTextArea(textArea);
        textArea.style.borderColor = color.borderColor;
        textArea.style.background = color.background;
        addDragListeners(textArea);
        textArea.addEventListener("input", ev => { 
            this.value = ev.target.value;
            queueSave();
        });
        textArea.addEventListener("pointerup", ev => {
            this.styleLeft = `${textArea.style.left}`;
            this.styleTop = `${textArea.style.top}`;
            queueSave();
        });
        textArea.addEventListener("contextmenu", ev => {
            ev.preventDefault();
            textArea.style.animationName = "bounce-out";
            setTimeout(() => { 
                textArea.remove();
            }, notes.animationDuration);
          
            notes.list.splice(notes.list.indexOf(this), 1);
            if (notes.list.length == 0) {
                document.dispatchEvent(new CustomEvent("slideclearbuttonout"));
                
            }
            queueSave();
        });
        document.dispatchEvent(new CustomEvent("slideclearbuttonin"));
        document.getElementById("notes").appendChild(textArea);
    }

    copyToTextArea(t) {
        t.value = this.value;
        t.style.left = this.styleLeft;
        t.style.top = this.styleTop;
    }
}

export class NotesClass {
    constructor() {
        this.list = [];
        this.shouldSave = false;
        this.animationDuration = 950;
    }

    // load notes
    load() {
        let notesJSON;
        if ((notesJSON = localStorage.getItem("notes")) !== null) { 
            let list = JSON.parse(notesJSON);
            for (let n of list) {
                let sd = StickySaveData.fromJSON(n);
                sd.saveToDocument(notes);
                this.list.push(sd);
            }
            if (this.list.length > 0) {
                document.dispatchEvent(new CustomEvent("slideclearbuttonin"));
            }
        } else { // if this is the first time, then create a new list
            console.error("could not parse localStorage.notes");
        }
    }

    // clear all notes in the list
    clear() {
        //play disappearing animation for each note
        const div = document.getElementById("notes");
        for (let n of div.children) {
            n.style.animationName = "bounce-out";
        }

        setTimeout(() => div.replaceChildren(), this.animationDuration);
        this.list.length = 0;
        queueSave();
    }
}