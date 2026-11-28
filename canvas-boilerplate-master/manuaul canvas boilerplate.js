var canvas = document.querySelector('canvas');
       
//Size of canvas
canvas.height = innerHeight;   // OR = window.innerHeight
canvas.width  = innerWidth;      //OR = window.innerWidth

let ctx = canvas.getContext('2d');

//Functions

 function distanceBtw(x1, y1, x2, y2) {  //func tcalculates dist btw 2 objects
  xDist = x1 - x2
  yDist = y1 - y2
  return Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));
 }
 
 function randomInt(startNum, endNum){
    return Math.floor(Math.random() * (endNum - startNum + 1)) + startNum;
}


        //Functions used to create the bouncing effect when circles touch (change their velocities)
        //Stp.1 rotate the two circles touching to be on the 1 axis and get rotated velocities
        //Stp.2 find a way around to apply this equation  v1 = [u1(m1-m2) + 2(m2 * u2)] / (m1 + m2)
        //                                                v2 = [u2(m2-m1) + 2(m2 * u1)] / (m1 + m2)
        //Note that this whole equation occurs on 1 axis since we have 2 velocity components; x and y
        
        //Rotate function rotates 
        function rotate(velocity, angle) {
            const rotatedVelocities = {
                x: velocity.x * Math.cos(angle) - velocity.y * Math.sin(angle),
                y: velocity.x * Math.sin(angle) + velocity.y * Math.cos(angle)
               };
            return rotatedVelocities;}
   
           //Resolve collision function
           function resolveCollision(particle1, particle2){
               //diff in velocities
               const dxDiff = particle1.velocity.x - particle2.velocity.x;
               const dyDiff = particle1.velocity.y - particle2.velocity.y;
   
               //diff in distance
               const xDistance = particle2.x - particle1.x;
               const yDistance = particle2.y - particle1.y;
   
               //Prevent overlaping of particles
               if(dxDiff * xDistance + dyDiff * yDistance >= 0){
   
                   //Grab the -(center angle) btw colliding particles
                   const angle = -(Math.atan2(yDistance, xDistance));
   
                   //mass is not realy needed but since following the equation we store mass in a var
                   const m1 = particle1.mass;
                   const m2 = particle2.mass;
                   
                   //Velocity before collision(rotated to lie on the x-axis)
                   let u1 = rotate(particle1.velocity, angle);
                   let u2 = rotate(particle2.velocity, angle);
                   //Note that u1, u2 and ---.velocity are all objects not variables
   
                   //velocity after collision (on the x-axis, thus the whole equation occurs on the x component)
                   let v1 = {x: (u1.x * (m1 - m2) + 2 * (m2 * u2.x)) / (m1 + m2),
                       y: u1.y};
                   let v2 = {x: (u2.x * (m2 - m1) + 2 * (m2 * u1.x)) / (m1 + m2),
                       y: u2.y};
                   
                   //Rotating angles back
                   let v1Final = rotate(v1, -angle)
                   let v2Final = rotate(v2, -angle)
   
                   //Swaping the new velocity object values
                   particle1.velocity.x = v1Final.x;
                   particle1.velocity.y = v1Final.y;
   
                   particle2.velocity.x = v2Final.x;
                   particle2.velocity.y = v2Final.y;
               }
   
           }


//Event Listeners
 window.addEventListener('resize', () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  init()
  animation()
 })

const mousey = {
 x: undefined , y :undefined};

window.addEventListener('mousemove', (event) =>{
 //Getting mouse coordinates
 mousey.x = event.clientX ;    //OR event.x
 mousey.y = event.clientY ;    //OR event.y
})

//Color Array
colorArray = []

//Creating Constructor function
function Circle(x, y, radius){
 this.stokeColor = 'blue'
 this.randFillColor = colorArray[randomInt(0, colorArray.length)]
 this.x = x;
 this.y = y;
 this.radius = radius;

 this.drawCircle = () => {
     ctx.beginPath();    //separates previous 2d object from the circle
     ctx.arc(this.x, this.y, this.radius, 0,Math.PI * 2, false)
     ctx.strokeStyle = this.stokeColor;
     ctx.stroke()        //initiating stroke 
     ctx.fillStyle = this.randFillColor;
     ctx.fill()          //initiating fill
 }

 this.update = () => {

     this.drawCircle()
 }
}

let circleArray = [];
function init(){
 circleArray = [];
 //Create a loop that stores circle values
 for (i = 1; i < 1; i++){
     radius = 30
     let x = Math.random() * canvas.width + radius
     let y = Math.random() * canvas.height + radius

     let circle = new Circle(x, y, radius)
     circleArray.push(circle)
 }

}

function animation(){
    requestAnimationFrame(animation);   //call baack passed in to the frame
 ctx.clearRect(0, 0, canvas.width, canvas.height);
 //Loops through circle array and draw all circles
 circleArray.forEach((value, index) => {
   circleArray[index].update();
  })
 }

init()
animation()