export const EventHandler = {

    IsMouseDragged(wind, tool, callback) {
       
        tool.canvas.addEventListener("mousemove", (event) => {
            if (tool.dragging) {
                callback(this.mouseX, this.mouseY);
            }
        });

        tool.canvas.addEventListener("click", (event) => {
            
            callback(this.mouseX, this.mouseY);
        });

        tool.canvas.addEventListener("mousedown", () => {
            tool.initial_held.x = tool.mouseX;
            tool.initial_held.y = tool.mouseY;
        });


        wind.addEventListener("mouseup", (event) => {
            tool.saved_initial_held.x = tool.initial_held.x;
            tool.saved_initial_held.y = tool.initial_held.y;

            tool.initial_held.x = -1;
            tool.initial_held.y = -1;

        });
    },

    // this also updates tool.canvas
    IsMouseHovered(tool, callback) {
        tool.canvas.addEventListener("mousemove", (event) => {
            tool.mouseX = Math.floor(
                (event.clientX - tool.canvas.getBoundingClientRect().left) /
                    tool.PixelSize
            );
            tool.mouseY = Math.floor(
                (event.clientY - tool.canvas.getBoundingClientRect().top) /
                    tool.PixelSize
            );
            
            callback();
        });
    },

    IsMouseClickedOnce(tool, callback) {
        tool.canvas.addEventListener("click", (event) => {
            callback();
        });
    }
};
