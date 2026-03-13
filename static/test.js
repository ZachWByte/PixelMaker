import { PixelTools } from "./tool.js";
import { EventHandler } from "./event.js";

const canvas = document.getElementById("mainCanvas");
const canvasOverlay = document.getElementById("overlayCanvas");

const width = 32;
const height = 32;
const PixelSize = 20;

let ctx = canvas.getContext("2d");
let ctxOverlay = canvasOverlay.getContext("2d");
let ImageData = ctx.createImageData(width, height);
let OverlayData = ctxOverlay.createImageData(width, height);

ctx.imageSmoothEnabled = false;
ctxOverlay.imageSmoothEnabled = false;



const tool = {
    currentTool: "pen",

    shape : {
        thickness: 1,
        type: "rect",
    },

    colour: {
        r: 0,
        g: 0,
        b: 0,
        a: 0,
    },

    initial_held: {
        x: -1,
        y: -1,
    },

    saved_initial_held: {
        x: -1, y: -1,
    },

    size: 1,
    dragging: false,
    mouseX: 0,
    mouseY: 0,

    w: width,
    h: height,

    ImageData: ImageData,
    OverlayData: OverlayData,
    boardData: ImageData.data,
    boardOverlayData: OverlayData.data,
    PixelSize: PixelSize,

    canvas: canvas,
    canvasOverlay: canvasOverlay,
};

const preview = {
    Array: [],
};

tool.canvas.width = width;
tool.canvas.height = height;
tool.canvas.style.width = width * PixelSize + "px";
tool.canvas.style.height = height * PixelSize + "px";
tool.canvas.style.imageRendering = "pixelated";
tool.canvasOverlay.width = width;
tool.canvasOverlay.height = height;
tool.canvasOverlay.style.width = width * PixelSize + "px";
tool.canvasOverlay.style.height = height * PixelSize + "px";
tool.canvasOverlay.style.imageRendering = "pixelated";


window.addEventListener("mousedown", () => (tool.dragging = true));
window.addEventListener("mouseup", () => (tool.dragging = false));

//  this updates the x and y value;


EventHandler.IsMouseDragged(window, tool, () => {
    if (tool.currentTool === "pen") {
        PixelTools.setPixel(tool.ImageData, tool.mouseX, tool.mouseY, tool.colour);
    }
    else if (tool.currentTool === "eraser") {
        PixelTools.setEraser(tool.ImageData, tool.mouseX, tool.mouseY);
    }
});

EventHandler.IsMouseHovered(tool, () => {
});

EventHandler.IsMouseClickedOnce(tool, () => {
    if (tool.currentTool === "bucket") {
        PixelTools.setBucket(tool.ImageData, tool.mouseX, tool.mouseY, tool.colour);
    }
});

// this is to change colour:
window.changeColour = function(colour) {
    tool.colour.r = colour.r;
    tool.colour.g = colour.g;
    tool.colour.b = colour.b;
    tool.colour.a = colour.a;

    console.log(tool.colour.r,
    tool.colour.g,
    tool.colour.b,
    tool.colour.a );
}

// this is to change tool:
window.changeTool = function(tooltype) {
    tool.currentTool = tooltype;
    console.log(tool.currentTool);
}

window.changeShape = function(thickness, shape = tool.shape.tpye) {
    tool.shape.thickness = thickness;
    tool.shape.type = shape;
}

const saveButton = document.getElementById("saveButton");
saveButton.addEventListener("click", () => {
    PixelTools.saveImage(canvas);
});

function updateLoop() {

    // settles the overview:
    // clear the previous frame:
    PixelTools.clearBoard(tool.OverlayData, preview.Array);
    preview.Array.length = 0;

    if (tool.currentTool === "pen" || tool.currentTool === "eraser" || tool.currenTool === "shape") {
        PixelTools.setPixel(tool.OverlayData, tool.mouseX, tool.mouseY, {r: 200, g: 200, b: 200, a:150 } );
        preview.Array.push({x: tool.mouseX, y: tool.mouseY});
    }

    // any function:
    if (tool.currentTool === "line") {
         PixelTools.setBackgroundLine(tool.OverlayData, tool, preview.Array);
         PixelTools.setLine(tool.ImageData, tool);
    }
    else if (tool.currentTool === "shape") {
        PixelTools.setBackgroundShape(tool.OverlayData, tool, preview.Array);
        PixelTools.setShape(tool.ImageData, tool);
    }



    ctx.putImageData(tool.ImageData, 0, 0);
    ctxOverlay.putImageData(tool.OverlayData, 0, 0);

    requestAnimationFrame(updateLoop);


}


updateLoop();