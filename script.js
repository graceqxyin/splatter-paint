function onMouseMove(event) {
    /*must be on mouse move, and must have event- paper.js specialty*/
    var path = new Path.Circle({
        center: event.middlePoint,
        radius: Math.round(Math.random() * 25) + 5 /*in px*/
        })
    /*draws transparent circles*/
    /*uses Math*/

    path.fillColor = {
        hue: event.count * 3,
        saturation: 1,
        brightness: 1
    }
}


