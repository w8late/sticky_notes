"use strict";

export function getMaxZIndex() {
    return localStorage.getItem("mzi") ?? 1;
}

export function saveMaxZIndex(newZIndex = 1) {
    localStorage.setItem("mzi", newZIndex);
}

export function randomInteger(n = Number.MAX_SAFE_INTEGER) {
    return Math.floor(Math.random() * n);
}

export function queueSave() {
    queueMicrotask(()=>document.dispatchEvent(new CustomEvent("savenotes")));
}

//https://stackoverflow.com/questions/24050738/javascript-how-to-dynamically-move-div-by-clicking-and-dragging *edited*

export function addDragListeners(elem) {
    let offsetX = 0, offsetY = 0;
    elem.addEventListener("pointerdown", ev => { 
        elem.setPointerCapture(ev.pointerId); 
        offsetX = ev.offsetX;
        offsetY = ev.offsetY;
        elem.style.zIndex = getMaxZIndex();
        saveMaxZIndex(Number(getMaxZIndex()) + 1);

    });
    elem.addEventListener("pointerup", ev => elem.releasePointerCapture(ev.pointerId));
    elem.addEventListener("pointermove", ev => {
        // if the pointer is on this element, drag it 
        if (elem.hasPointerCapture(ev.pointerId)) {
            elem.style.left = `${ev.pageX-offsetX/* ev.movementX */}px`;
            elem.style.top = `${ev.pageY-offsetY/*ev.movementY*/}px`;
        }
    });
}