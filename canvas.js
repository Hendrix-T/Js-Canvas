let canvas = document.getElementById("canvas1");

canvas.width = window.innerWidth;
canvas.height= window.innerHeight;

let ctx = canvas.getContext('2d');

/*
//drawing squares  
//context.fillRect(x, y, width, height);
ctx.fillStyle = 'rgba(100, 150, 250, 100)';//this style property styles any 2d fill object after it
ctx.fillRect( innerWidth * 0.1, innerHeight * 0.2, 0.15 * innerWidth, 0.325 * innerHeight);
ctx.fillStyle = 'rgba(50, 50, 125, 50)';//we define a style above our 2d object to counter the style above with a new one
ctx.fillRect( innerWidth * 0.75, innerHeight * 0.2, 0.15 * innerWidth, 0.325 * innerHeight);
ctx.fillStyle = 'rgba(25, 25, 62, 25)';
ctx.fillRect(innerWidth * 0.45, innerHeight * 0.6, 0.15 * innerWidth, 0.325 * innerHeight);

//drawing a line
ctx.strokeStyle = 'rgba(255, 255, 255, 50)';// styles all 2d stoke objects(lines and arcs) below it
ctx.beginPath();//specifies that a new 2d stroke object is about to be drawn and should not be linked with the previous
ctx.moveTo(200, 200);
ctx.lineTo(1100, 200);
ctx.stroke();//displays the object
*/

/*
Writting text
ctx.fillText("Text")
*/

/*
//Object Oriented Programming is a strategy of creating databases that uses objects
//In Object Oriented Pogramming or in Javascript, there are two types of functions:
//Factory Functions : they create new instances. they start their name with lowercase letters
function objectName(){    //Just the normal way of declaring function objects
    return {
        objectProperty: value
    };
}
let objectVar = objectName();
objectVar.objectName

//Constructor Functions : These create new instances (objects). They start their names with Capital letters
function ObjectName (){   //We don't need the return value here
    this.objectProperty = value;   //the |this.| is a refrence that must be written infront of every property
}

const objectVar = new ObjectName();
// new infront of the ObjectName creates a new object and then uses the |this.| as a refrence to the object values
*/
let mousey = {
    x: undefined,
    y: undefined
};
window.addEventListener('mousemove', (event) => {
 mousey.x = event.x;
 mousey.y = event.y;
})
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height= window.innerHeight;
    initial();
})

let circleArray = ['#488edf', '#73e086', '#dff0b0', '#eccdec', '#faaa4e']
function Circle (x, y, dx, dy, radius, maxRadius){
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;
    this.maxRadius = maxRadius;
    this.minRadius = radius;
    this.circleColor = circleArray[Math.floor(Math.random() * circleArray.length)];
   console.log(this.circleColor);
    this.draw = function(){
        ctx.beginPath();
        //context.arc(x, y, r, starting angle, ending angle, draw counter-clockwise)
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.strokeStyle = 'black';
        ctx.fillStyle = this.circleColor;
        ctx.fill();
    }
    
    this.movingCircle = function(){             
        
       if (this.x + this.radius > innerWidth || this.x - this.radius < 0){//meaning if the x-coordinate is extends pass the innerWidth or pass its origin ,//runcode
        this.dx = -this.dx
       }
       if (this.y + this.radius > innerHeight || this.y - this.radius < 0){
        this.dy = -this.dy// the = -value is more precise because it tells you we are changing the value to a -ve value and not minusing anything
       }

       this.x += this.dx;  //this loops the objects so they move rightwards
       this.y += this.dy;  //this loops the objects so they move upwards
       
       if(mousey.x - this.x < 40 && mousey.x - this.x > -40
        && mousey.y - this.y < 40 & mousey.y - this.y > -40) {
         if(this.radius <= this.maxRadius){
           this.radius += 1;
        }
       } else if (this.radius >= this.minRadius){
        this.radius -= 1;
       }

       this.draw(); //object methods must be defined below the rest of the code for it to work
      
    }
}


let circleCollection = [];

function initial () {
    circleCollection = [];
    for(let i = 0; i < 500; i++){
        //we wanna make sure all our variables are randomized in each loop
        let radius = Math.random() * 6 + 1; 
        let x = Math.random() * (innerWidth - radius * 2) + radius;
          let y = Math.random() * (innerHeight - radius * 2) + radius;
          let dx = (Math.random() * 0.05) - 0.05;      //motion change in the x-axis
          let dy = (Math.random() * 0.05) - 0.05;      // motion change in the y axis
        let maxRadius = 40; 
          const circle = new Circle(x, y, dx, dy, radius, maxRadius);
         circleCollection.push(circle);
         animation();
        }
}

function animation (){
    //the requestAnimationFrame() is a function that crates an endless loop untill it is made to stop
    //it is declared in a function and takes the parent function as its argument i.e requestAnimationFrame(parentFunction);
    requestAnimationFrame(animation);
    //the context.clearEct() clears the canvas evry time the funtion is looped or the page is refreshed
    // It stops circles from repeating themselves as they loop in a direction and 
    ctx.clearRect(0, 0, innerWidth, innerHeight);  // so that it clears from (0,0) and clears through the windows height and width
    
    circleCollection.forEach((value, index) => {
    circleCollection[index].movingCircle();
 })   

}


initial();
//looping the circles and inserting them in an array
