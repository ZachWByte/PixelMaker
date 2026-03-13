// create the colour wheel
const canvas = document.getElementById("Wheel");
const ctx = canvas.getContext("2d");
const toggleOffButton = document.getElementById("CloseWheel");
const mainWheel = document.getElementById("colourWheel");

toggleOffButton.addEventListener("click", () => {
    mainWheel.style.display = "none";
}
)

// create the colour slots for u to select:

const colourCONTAINER = document.getElementById("CONTAINER_colourSelection");
const row = 10;
const col = 2;

let lastSelectedColourButton;
let currentlySelected;

const defaultColors = [
  "rgba(0, 0, 0, 1)",        // Black
  "rgba(255, 255, 255, 1)",  // White
  "rgba(128, 128, 128, 1)",  // Gray
  "rgba(255, 59, 48, 1)",    // Red
  "rgba(255, 149, 0, 1)",    // Orange
  "rgba(255, 204, 0, 1)",    // Yellow
  "rgba(52, 199, 89, 1)",    // Green
  "rgba(0, 199, 190, 1)",    // Teal
  "rgba(0, 122, 255, 1)",    // Blue
  "rgba(175, 82, 222, 1)"    // Purple
];
// ^ i shoudl save in a database for user (if they log in for example)


for (let i = 0; i < row * col; i++) {

     const one_col = document.createElement('div');
    one_col.classList.add('one_col');
    if( i < defaultColors.length ) {
        one_col.style.backgroundColor = defaultColors[i];
    }
    else {
        one_col.style.backgroundColor = "rgba(255,255,255,255)";
    }
    
   
   

    // Click to select colour:
    one_col.addEventListener('click', () => {
        console.log(one_col.style.backgroundColor);
        const bgColour = get_rgbfromHex(one_col.style.backgroundColor);
        window.changeColour(bgColour);

        // this changes the selected Border
        if(currentlySelected) {
            currentlySelected.classList.remove('focused');
        }
        currentlySelected = one_col;
        currentlySelected.classList.add('focused');
    });

    // Double Click
    one_col.addEventListener('dblclick', () => {
        mainWheel.style.display = "block";
        
        lastSelectedColourButton = one_col;

         if(currentlySelected) {
            currentlySelected.classList.remove('focused');
        }
        currentlySelected = one_col;
        currentlySelected.classList.add('focused');
    });

    colourCONTAINER.appendChild(one_col);
}




// create the colour wheel to select your colour:
const radius = canvas.width / 2;
const center = { x : canvas.width / 2, 
y : canvas.height / 2}

let light = 0.5; // this one can be adjustbuyt
let alpha = 1;



// draw the circle:
for (let angle = 0; angle < 360; angle++) {

// radians for the time beign:
	const start = angle * Math.PI / 180;
	const end = (angle + 1) * Math.PI / 180;

	ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.arc(center.x, center.y, radius, start, end);
    ctx.closePath();

    ctx.fillStyle = `hsl(${angle}, 100%, 50%)`;
    ctx.fill();
}

// convert hsl to rgb
function get_rgb(hue, sat, lig) {
    // colour itnensity fomrula
    const c = (1 - Math.abs(2 * lig - 1)) * sat; // chroma

    // x (secondary_colour)
    const x = c * (1 - Math.abs((hue/60) % 2 - 1));
    const m = lig - c / 2;

    let r, g, b;
    
    const index = Math.floor( hue / 60 ) % 6;
    switch(index) {
        case 0: r = c; g = x; b = 0; break;
        case 1: r = x; g = c; b = 0; break;
        case 2: r = 0; g = c; b = x; break;
        case 3: r = 0; g = x; b = c; break;
        case 4: r = x; g = 0; b = c; break;
        case 5: r = c; g = 0; b = x; break;
    }

    // scale to 255:
    return { r: Math.round((r + m) * 255), 
    g: Math.round((g + m) * 255), 
    b: Math.round((b + m)* 255), 
    a: alpha * 255,
    };
}


let currentSelectColor;


canvas.addEventListener("click", (event) => {
    event.stopPropagation();
    event.preventDefault();

    const clickedPosition = {
        x: event.clientX - canvas.getBoundingClientRect().left,
        y: event.clientY - canvas.getBoundingClientRect().top,
    }

    // colour selected
    // hue is the angle, saturation is the distance away from center

    let x_fromCircle = clickedPosition.x - center.x;
    let y_fromCircle = clickedPosition.y - center.y;

    const distance_fromCenter = Math.sqrt(x_fromCircle ** 2 + y_fromCircle ** 2);
    if (distance_fromCenter > radius) {
        return;
        // out of circle
    }

    // calc the hue:
    let angle = Math.atan2(x_fromCircle, y_fromCircle);

    // HUE is 0 - 360; 
    const H = (( angle < 0 ? angle + 2 * Math.PI : angle ) * 180 / Math.PI );
    const S = distance_fromCenter / radius;
    const L = light;

    let newrgb = get_rgb(H,S,L);
    lastSelectedColourButton.style.backgroundColor = `rgba(${newrgb.r}, ${newrgb.g}, ${newrgb.b}, ${newrgb.a})`;
}
)


function get_rgbfromHex(colorString) {
     // Match rgb or rgba numbers
    const regex = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/;
    const match = colorString.match(regex);

    if (!match) return null; // invalid format

    return {
        r: parseInt(match[1], 10),
        g: parseInt(match[2], 10),
        b: parseInt(match[3], 10),
        a: match[4] !== undefined ? parseFloat(match[4]) : 255 // default alpha 1
    };
}





