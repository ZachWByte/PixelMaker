export const PixelTools = {
    // to set individual Pixel based on located and (RGB);
    setPixel(board, x, y, color) {

        // get the position of the index for the pixelart
        const index = (y * board.width + x) * 4;
        board.data[index]     = color.r;
        board.data[index + 1] = color.g;
        board.data[index + 2] = color.b;
        board.data[index + 3] = color.a;
    },

    clearBoard(board, array) {
       let arraySize = array.length;
       for(let i = 0; i < arraySize; i++) {
           const point = array[i];
           if (!point) continue;
           const index = (point.y * board.width + point.x) * 4;
           board.data[index + 3] = 0;
       }
    },

    setEraser(board, x, y) {
        const index = (y * board.width + x) * 4;
        board.data[index + 3] = 0;
    },

    setBucket(board, x, y, color) {
        // get the original colour of the 

        // helper function to get colour
    function ifColourEqual( px, py, target ) {
    const index = (py * board.width + px) * 4;   
    return (
           board.data[index] === target.r && 
           board.data[index + 1] === target.g && 
           board.data[index + 2] === target.b && 
           board.data[index + 3] === target.a
    )}

    function getColour( px, py ) {
        const index = (py * board.width + px) * 4;   
    return {
           r: board.data[index], 
           g: board.data[index + 1], 
           b: board.data[index + 2],            
           a: board.data[index + 3]
    }
    }
    
    // any colourn same as this will geet cahnges
    const targetColour = getColour(x,y);

    const bucket_array = [];
    const have_notchecked = [];

    // push in the first index:
    have_notchecked.push({x: x, y: y});

    while(have_notchecked.length > 0) {
        const current = have_notchecked.pop();

        // check in bounds:
        if (current.x < 0 || current.y < 0 || current.x >= board.width || current.y >= board.height) {
            continue;
        }

        if (ifColourEqual(current.x, current.y, targetColour)) {
            bucket_array.push({x: current.x, y: current.y});

            // immediate recolour
            this.setPixel(board, current.x, current.y, color);

            // append the nearby tiles and redo the search
            have_notchecked.push({x: current.x + 1, y: current.y});
            have_notchecked.push({x: current.x - 1, y: current.y});
            have_notchecked.push({x: current.x, y: current.y + 1});
            have_notchecked.push({x: current.x, y: current.y - 1});
        }
    }


    },


    

    // this is called everyframe
    setLine(board, tool) {
        if (tool.initial_held.x === -1 || tool.initial_held.y === -1) {
            if ( tool.saved_initial_held.x != -1 ) {
                const linePixel = this.getLinePixels(tool.saved_initial_held.x, tool.saved_initial_held.y, tool.mouseX, tool.mouseY);

                for ( let i = 0; i < linePixel.length; i++ ) {
                    this.setPixel(board,  linePixel[i].x, linePixel[i].y, tool.colour);
                }

                tool.saved_initial_held.x = -1;

            }
        }
        // if let go:
    },

    // set up the canvas2 background line
    setBackgroundLine(board, tool, arr) {

        // if let go then initial held is set to (x: -1, y -1);
        if (tool.initial_held.x === -1 || tool.initial_held.y === -1) {
            return;
        }

        // get the array of line pixel
        const linePixel = this.getLinePixels(tool.initial_held.x, tool.initial_held.y, tool.mouseX, tool.mouseY);

        // if let go:
        
        for( let i = 0; i < linePixel.length; i++) {
            this.setPixel(board, linePixel[i].x, linePixel[i].y, tool.colour);
            arr.push({x: linePixel[i].x, y: linePixel[i].y});
        }
    },

    // set up the canvas2 background shape (can be rectangle or any shape);
    setBackgroundShape(board, tool, arr) {
        // if let go then initial held is set to (x: -1, y -1);
        if (tool.initial_held.x === -1 || tool.initial_held.y === -1) {
            return;
        }

        const shapeArray = [];

        // to get the fully fille recntagle
        this.getShape(tool.initial_held.x, tool.initial_held.y, tool.mouseX, tool.mouseY, shapeArray, tool.shape.type, tool.shape.thickness);
        
        for( let i = 0; i < shapeArray.length; i++) {
            this.setPixel(board, shapeArray[i].x, shapeArray[i].y, tool.colour);
            arr.push({x: shapeArray[i].x, y: shapeArray[i].y});
        }
     },

     setShape(board, tool) {
        if (tool.initial_held.x === -1 || tool.initial_held.y === -1) {
            if ( tool.saved_initial_held.x != -1 ) {

            const pixelArray = [];
            this.getShape(tool.saved_initial_held.x, tool.saved_initial_held.y, tool.mouseX, tool.mouseY, pixelArray,tool.shape.type, tool.shape.thickness);

                for ( let i = 0; i < pixelArray.length; i++ ) {
                    this.setPixel(board,  pixelArray[i].x, pixelArray[i].y, tool.colour);
                }

                tool.saved_initial_held.x = -1;

            }
        }
    },


    // i need to also figure this thing out ~~ no idea lol
    getLinePixels(x0, y0, x1, y1) {
    const pixels = [];
    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
    let sx = x0 < x1 ? 1 : -1;
    let sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;

    while (true) {
        pixels.push({ x: x0, y: y0 }); // Add the current pixel

        if (x0 === x1 && y0 === y1) break;

        let e2 = 2 * err;
        if (e2 > -dy) {
            err -= dy;
            x0 += sx;
        }
        if (e2 < dx) {
            err += dx;
            y0 += sy;
        }
    }
       return pixels;
    },

    // the array is to store the value
    getShape(x0, y0, x1, y1, array, type, thickness = 1) {
         const leftx = Math.min(x0, x1);
         const rightx = Math.max(x0, x1);
         const topy = Math.min(y0, y1);
         const bottomy = Math.max(y0, y1);


         if (type === "filledrect") {
             for (let y = topy; y <= bottomy; y++) {
                 for (let x = leftx; x <= rightx; x++) {

                    array.push({x:x, y:y});
                 }
             }
         }
         else if (type === "rect") {
             for (let layer = 0; layer < thickness; layer++) {

                // Top & Bottom
                for (let x = leftx + layer; x <= rightx - layer; x++) {
                    array.push({ x: x, y: topy + layer });
                    array.push({ x: x, y: bottomy - layer });
                }

                // Left & Right
                for (let y = topy + layer + 1; y < bottomy - layer; y++) {
                    array.push({ x: leftx + layer, y: y });
                    array.push({ x: rightx - layer, y: y });
                }
             }
         }
         else if (type === "filledcircle") {
               const circleCentreX = (leftx + rightx)/2;
               const circleCentreY = (topy + bottomy)/2;

               const radiusX = (leftx - rightx) / 2;
               const radiusY = (topy - bottomy) / 2;


             for (let y = topy; y <= bottomy; y++) {
                 for (let x = leftx; x <= rightx; x++) {
                       const dx = x - circleCentreX;
                       const dy = y - circleCentreY;

                        // Ellipse formula
                       if ((dx * dx) / (radiusX * radiusX) + (dy * dy) / (radiusY * radiusY) <= 1) {
                           array.push({ x: x, y: y });
                          }
                 }
             }
         }
         else if (type === "circle") {

            const circleCentreX = Math.abs(leftx + rightx) / 2;
            const circleCentreY = Math.abs(topy + bottomy) / 2;

            const radiusX = Math.abs(leftx - rightx) / 2;
            const radiusY = Math.abs(topy - bottomy) / 2;

            const edgeWidth = thickness / Math.max(radiusX, radiusY); 
            

            for (let y = topy; y <= bottomy; y++) {
                for (let x = leftx; x <= rightx; x++) {

                    const dx = x - circleCentreX;
                    const dy = y - circleCentreY;

                    const value =
                        (dx * dx) / (radiusX * radiusX) +
                        (dy * dy) / (radiusY * radiusY);

                    // draw only boundary band
                    if (value >= 1 - edgeWidth && value <= 1 + edgeWidth) {
                        array.push({ x: x, y: y });
                    }
                }
            }
        }
    },

    saveImage(canvas) {
        const link = document.createElement("a");
        link.download = "pixel-art.png";   // filename
        link.href = canvas.toDataURL("image/png"); 
        link.click();
    },

 
};


// puesdo code for states:
// i will save the let state = 0;
// state++ everytime a function is called that is on the maincanvas;
// store the array of the changes (tools, tiles, data ? or soemthing)
// then when undo -> i should do a check on it  -> i probably need some interpreter of the data and what ufnction to call
// again undo is very hard to mkae lmao
//
//