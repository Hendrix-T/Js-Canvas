import utils from './src/js/utils'

const canvas = document.querySelector('canvas')
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let ctx = canvas.getContext('2d');


const mousey = {
x: 100,
y: 100
}


// Event Listeners
addEventListener('mousemove', (event) => {
mousey.x = event.y
mousey.y = event.y
})

addEventListener('resize', () => {
canvas.width = innerWidth
canvas.height = innerHeight

init()
animate()
})
function Circle (x, y, radius, color) {
    this.x = x
    this.y = y
    this.radius = radius
    this.color = color;

    this.dra = () => {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false)
    ctx.fillStyle = this.color
    ctx.fill()
    ctx.closePath()
}

this.update = () => {
    this.draw()
}
}
// Implementation
let objects
function init() {
  objects = []

  for (let i = 0; i < 400; i++) {
    // objects.push()
  }
}

// Animation Loop
function animate() {
  requestAnimationFrame(animate)
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  ctx.fillText('HTML CANVAS BOILERPLATE', mousey.x, mousey.y)
  // objects.forEach(object => {
  //  object.update()
  // })
}

init()
animate()
