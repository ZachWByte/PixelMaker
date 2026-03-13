///////// ---- THE UI TOOLS ON THE RIGHT ------- \\\\\\\\\\\ :)

const toolBar = document.getElementById("CONTAINER_toolSelection");

const toolsArray = [
    { name: "pen", x: 0, y: 0 },
    { name: "eraser", x: 1, y: 0},
    { name: "line", x: 2, y: 0 },
    { name: "bucket", x: 3, y: 0 },
    { name: "shape", x: 4, y: 0},
]
for(let i = 0; i < toolsArray.length; i++) {
    const toolbtn = document.createElement("div");
    toolbtn.classList.add("one_tool");

    toolbtn.style.backgroundSize = `512px 512px`;

    let tx = toolsArray[i].x * 64 + 1;
    let ty = toolsArray[i].y * 64;

    toolbtn.style.backgroundPosition = `-${tx}px -${ty}px`;
    
    // set the tools:
    toolbtn.addEventListener("click", ()=> {
        window.changeTool(toolsArray[i].name);
        if(currentlySelectedTool) {
            currentlySelectedTool.classList.remove('focused');
        }
        currentlySelectedTool = toolbtn;
        currentlySelectedTool.classList.add('focused');
    });

    // for certain tools certain feature:
    if (toolsArray[i].name === "shape") {
        toolbtn.addEventListener("dblclick", ()=> {
            shapeUI.style.display = "block";
        });
    }

    toolBar.appendChild(toolbtn);
}




///////// ---- THE UI FOR THE SHAPE SELECTOR ------- \\\\\\\\\\\ :)

const shapeUI = document.getElementById("shapeUI");
const shapeBar = document.getElementById("shapeSelector");

const possibleShape = [ 
    { name: "rect", x: 0, y: 1},
    { name: "filledrect", x: 1, y: 1},
    { name: "circle", x: 2, y: 1},
    { name: "filledcircle", x: 3, y: 1},
]

let currentlySelectedTool;

for ( let i = 0; i < possibleShape.length; i++) {
    const toolbtn = document.createElement("div");
    toolbtn.classList.add("one_shape");

    toolbtn.style.backgroundSize = `256px 256px`;

    let tx = possibleShape[i].x * 32;
    let ty = possibleShape[i].y * 32;

    toolbtn.style.backgroundPosition = `-${tx}px -${ty}px`;
    
    // set the tools:
    toolbtn.addEventListener("click", ()=> {
        
        window.changeShape(thickness, possibleShape[i].name);
        
    });



    shapeBar.appendChild(toolbtn);
}

let thickness = 1;
// for the slider to detect a change in thickness

const thicknessSlider = document.getElementById("thicknessSLIDER");
const thicknessText = document.getElementById("thicknessTEXT");

thicknessSlider.addEventListener("input", function() {
    thickness = thicknessSlider.value;
    window.changeShape(thickness);
    thicknessText.textContent = "Thickness: " + thicknessSlider.value;

});
