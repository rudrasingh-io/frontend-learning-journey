# 🎨 MOUSE & KEYBOARD EVENTS - VISUAL GUIDE

## Event Listener Flow

```
┌─────────────────────────────────────────────────┐
│           USER ACTION                           │
│    (Click, Type, Hover, etc.)                   │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│           BROWSER DETECTS EVENT                 │
│    Creates Event Object with properties         │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│       EVENT LISTENER ACTIVATED                  │
│    element.addEventListener("click", ...)        │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│       CALLBACK FUNCTION EXECUTES                │
│    Your code runs with event object             │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│           ACTION COMPLETED                      │
│    DOM updated, styles changed, etc.            │
└─────────────────────────────────────────────────┘
```

---

## Event Object Structure

```
                    EVENT OBJECT
                         │
        ┌────────────────┼────────────────┐
        │                │                │
    PROPERTIES       METHODS          TARGET INFO
        │                │                │
    ┌───┴───┐        ┌───┴───┐      ┌────┴────┐
    │       │        │       │      │         │
  .type   .key    .prevent  .stop  .target  .current
          .clientX Default() Prop()          Target
          .clientY
```

---

## Mouse Event Types Hierarchy

```
                    MOUSE EVENTS
                         │
        ┌────────────────┼────────────────┐
        │                │                │
    CLICK            HOVER             MOVE
        │                │                │
   ┌────┴────┐      ┌────┴────┐          │
   │    │    │      │    │    │          │
click dbl context  enter leave move    wheel
     click menu    over  out
```

---

## Keyboard Event Flow

```
USER PRESSES KEY
       │
       ▼
┌──────────────┐
│   keydown    │ ← Fires first (repeats if held)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   keypress   │ ← Deprecated - don't use
└──────┬───────┘
       │
USER RELEASES KEY
       │
       ▼
┌──────────────┐
│    keyup     │ ← Fires on release
└──────────────┘
```

---

## Event Bubbling Visual

```
HTML Document
┌─────────────────────────────────────┐
│ document                            │
│  ┌──────────────────────────────┐   │
│  │ <body>                       │   │
│  │  ┌──────────────────────┐    │   │
│  │  │ <div id="parent">    │    │   │
│  │  │  ┌────────────────┐  │    │   │
│  │  │  │ <button>       │  │    │   │
│  │  │  │   CLICK! ◄─────┼──┼────┼───┼─── User clicks
│  │  │  │                │  │    │   │
│  │  │  └────────────────┘  │    │   │
│  │  │         │ ▲          │    │   │
│  │  │         │ │          │    │   │
│  │  └─────────┼─┼──────────┘    │   │
│  │            │ │               │   │
│  └────────────┼─┼───────────────┘   │
│               │ │                   │
└───────────────┼─┼───────────────────┘
                │ │
        CAPTURE │ │ BUBBLE
         (down) │ │ (up)
                ▼ ▲
```

### Event Flow Phases:
1. **CAPTURE** ↓ (document → target)
2. **TARGET** ● (at target element)
3. **BUBBLE** ↑ (target → document)

---

## event.target vs event.currentTarget

```
<div id="parent">
    <button id="child">Click</button>
</div>

parent.addEventListener("click", (event) => {
    // User clicked the button
    
    event.target        → <button>  (what was clicked)
    event.currentTarget → <div>     (where listener is)
});

Visualization:
┌─────────────────────────────────────┐
│ DIV (currentTarget)                 │
│  Listener is here ●                 │
│                                     │
│  ┌───────────────────────┐          │
│  │ BUTTON (target)       │          │
│  │   Click happened ◄──  │          │
│  └───────────────────────┘          │
│                                     │
└─────────────────────────────────────┘
```

---

## Mouse Coordinate Systems

```
SCREEN Coordinates (screenX, screenY)
┌─────────────────────────────────────────────┐
│ Physical Monitor                            │
│  (0,0)                                      │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │ Browser Window                        │  │
│  │  (0,0) ← clientX, clientY             │  │
│  │                                       │  │
│  │  ┌─────────────────────────────────┐  │  │
│  │  │ Document/Page                   │  │  │
│  │  │  (0,0) ← pageX, pageY           │  │  │
│  │  │                                 │  │  │
│  │  │  ┌───────────────┐              │  │  │
│  │  │  │ Element       │              │  │  │
│  │  │  │  (0,0)        │              │  │  │
│  │  │  │    ↑          │              │  │  │
│  │  │  │  offsetX,Y    │              │  │  │
│  │  │  │               │              │  │  │
│  │  │  │     ● Click   │              │  │  │
│  │  │  └───────────────┘              │  │  │
│  │  │                                 │  │  │
│  │  └─────────────────────────────────┘  │  │
│  │                                       │  │
│  └───────────────────────────────────────┘  │
│                                             │
└─────────────────────────────────────────────┘
```

### Coordinate Types:
- **screenX/Y**: Relative to physical monitor
- **clientX/Y**: Relative to visible viewport
- **pageX/Y**: Relative to full document (includes scroll)
- **offsetX/Y**: Relative to target element

---

## Event Delegation Pattern

```
❌ BAD: Many Listeners
┌─────────────────────┐
│ <ul>                │
│  ┌───────────────┐  │
│  │ <li> ●        │  │ ← listener 1
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │ <li> ●        │  │ ← listener 2
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │ <li> ●        │  │ ← listener 3
│  └───────────────┘  │
│  ... (100 items)    │
└─────────────────────┘

✅ GOOD: One Listener
┌─────────────────────┐
│ <ul> ●              │ ← ONE listener
│  ┌───────────────┐  │
│  │ <li>          │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │ <li>          │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │ <li>          │  │
│  └───────────────┘  │
│  ... (100 items)    │
└─────────────────────┘

ul.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        // Handle click
    }
});
```

---

## Three Function Types

```
1. NAMED FUNCTION (Removable)
┌──────────────────────────────────┐
│ function handleClick(event) {    │
│     console.log("Clicked!");     │
│ }                                │
│                                  │
│ element.addEventListener(        │
│     "click",                     │
│     handleClick  ◄─── Reference  │
│ );                               │
│                                  │
│ element.removeEventListener(     │
│     "click",                     │
│     handleClick  ◄─── Can remove │
│ );                               │
└──────────────────────────────────┘

2. ANONYMOUS FUNCTION (Not Removable)
┌──────────────────────────────────┐
│ element.addEventListener(        │
│     "click",                     │
│     function(event) {            │
│         console.log("Clicked!"); │
│     }                            │
│ );                               │
│                                  │
│ ❌ Cannot remove!                │
└──────────────────────────────────┘

3. ARROW FUNCTION (Not Removable)
┌──────────────────────────────────┐
│ element.addEventListener(        │
│     "click",                     │
│     (event) => {                 │
│         console.log("Clicked!"); │
│     }                            │
│ );                               │
│                                  │
│ ❌ Cannot remove!                │
└──────────────────────────────────┘
```

---

## preventDefault() Effect

```
WITHOUT preventDefault():
User clicks link
     │
     ▼
Browser navigates to URL ✅

WITH preventDefault():
User clicks link
     │
     ▼
event.preventDefault()
     │
     ▼
Navigation blocked ❌
Custom action runs ✅
```

### Common Use Cases:
```
LINKS
<a> click → preventDefault() → Custom navigation

FORMS
<form> submit → preventDefault() → AJAX submission

CONTEXT MENU
Right click → preventDefault() → Custom menu

DRAG & DROP
dragstart → preventDefault() → Custom drag behavior
```

---

## stopPropagation() Effect

```
WITHOUT stopPropagation():
┌─────────────────────┐
│ <div> ●             │ ← Listener fires
│  ┌───────────────┐  │
│  │ <button> ●    │  │ ← Click here, fires too!
│  │   CLICK       │  │    Event bubbles up ↑
│  └───────────────┘  │
└─────────────────────┘

WITH stopPropagation():
┌─────────────────────┐
│ <div>               │ ← Listener NOT fired
│  ┌───────────────┐  │
│  │ <button> ●    │  │ ← Click here, fires
│  │   CLICK       │  │    Bubbling stopped! ●
│  └───────────────┘  │
└─────────────────────┘
```

---

## Keyboard Shortcuts Pattern

```
document.addEventListener("keydown", (e) => {
    
    Ctrl + S → Save
    ┌─────────────────┐
    │ if (e.ctrlKey && │
    │     e.key === "s")│
    │ {               │
    │   save();       │
    │ }               │
    └─────────────────┘
    
    Ctrl + K → Search
    ┌─────────────────┐
    │ if (e.ctrlKey && │
    │     e.key === "k")│
    │ {               │
    │   search();     │
    │ }               │
    └─────────────────┘
    
    Escape → Close
    ┌─────────────────┐
    │ if (e.key ===   │
    │     "Escape") { │
    │   close();      │
    │ }               │
    └─────────────────┘
});
```

---

## Hover State Machine

```
           START (no mouse)
                 │
                 │
        mouseenter/mouseover
                 │
                 ▼
           ┌─────────┐
           │ HOVER   │
           │ STATE   │
           └─────────┘
                 │
                 │
        mouseleave/mouseout
                 │
                 ▼
           ┌─────────┐
           │ NORMAL  │
           │ STATE   │
           └─────────┘
                 │
                 │ Loop back
                 └────────┐
                          │
        mouseenter/mouseover
```

---

## Event Timeline

```
Time →
─────────────────────────────────────────────────►

User Actions:
  Click    Type    Hover    Click
    ↓       ↓        ↓        ↓
    ●       ●        ●        ●

Events Created:
  click   keydown  mouseenter click
    ↓       ↓        ↓        ↓

Listeners Fire:
  ┌───┐   ┌───┐    ┌───┐    ┌───┐
  │ ● │   │ ● │    │ ● │    │ ● │
  └───┘   └───┘    └───┘    └───┘

Callbacks Execute:
  ┌─────────────────────────────┐
  │ Your code runs here         │
  └─────────────────────────────┘

DOM Updates:
  ┌─────────────────────────────┐
  │ Styles change, content added│
  └─────────────────────────────┘

UI Refreshes:
  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
  User sees updated page
```

---

## Common Event Properties Quick View

```
MOUSE EVENT OBJECT
├── type: "click"
├── target: <button>
├── currentTarget: <div>
├── clientX: 150
├── clientY: 200
├── pageX: 150
├── pageY: 2500
├── screenX: 450
├── screenY: 300
├── button: 0 (left=0, middle=1, right=2)
├── altKey: false
├── ctrlKey: false
├── shiftKey: false
├── metaKey: false
├── bubbles: true
└── preventDefault()
    stopPropagation()

KEYBOARD EVENT OBJECT
├── type: "keydown"
├── target: <input>
├── key: "a"
├── code: "KeyA"
├── keyCode: 65 (deprecated)
├── altKey: false
├── ctrlKey: false
├── shiftKey: false
├── metaKey: false
├── repeat: false
└── preventDefault()
    stopPropagation()
```

---

## Event Listener Lifecycle

```
1. ATTACH
   element.addEventListener("click", handler)
        │
        ▼
   ┌─────────────┐
   │  LISTENING  │
   │    (idle)   │
   └─────────────┘
        │
2. EVENT OCCURS
   User clicks
        │
        ▼
   ┌─────────────┐
   │  EXECUTING  │
   │  handler()  │
   └─────────────┘
        │
        ▼
   ┌─────────────┐
   │  LISTENING  │
   │   (idle)    │
   └─────────────┘
        │
3. REMOVE (optional)
   element.removeEventListener("click", handler)
        │
        ▼
   ┌─────────────┐
   │   REMOVED   │
   │   (done)    │
   └─────────────┘
```

---

**Use these visual aids to understand event concepts better!** 🎨
