const canvas=document.getElementById('canvasId')
const downloadButton=document.getElementById('downloadButton')
const undoButton=document.getElementById('undoButton')
// canvas dimension/
const canvasHeight= window.innerHeight*0.7
// const canvasWidth= window.innerWidth*0.7
const canvasWidth=(Window.innerWidth <= 500)? window.innerWidth*0.8:window.innerWidth*0.5
canvas.height=canvasHeight
canvas.width=canvasWidth
const context=canvas.getContext("2d")
let isDrawing=false
let drawingPath=[]
/** 
 * @desc-Listens to user event
 * @param=null
 * @returns=null
*/
const addEventListener=()=>{
 canvas.onmousedown=(e)=>{
    isDrawing=true
    // console.log(canvas)
    const rect=canvas.getBoundingClientRect()
//    console.log(rect.left,vect.top)
// console.log(e.clientX-rect.left)
const x=e.clientX-rect.left
const y=e.clientY-rect.top
const mouse=[x,y] //mouselocation
drawingPath.push([mouse])

}
canvas.onmousemove=(e)=>{
    if(isDrawing==true){
        //  console.log(canvas)
    const rect=canvas.getBoundingClientRect()
//    console.log(rect.left,vect.top)
// console.log(e.clientX-rect.left)
const x=e.clientX-rect.left
const y=e.clientY-rect.top
const mouse=[x,y] //mouselocation
const lastPath = drawingPath[drawingPath.length -1]
lastPath.push(mouse)
draw()
}
}
canvas.onmouseup=()=>{
isDrawing=false
}
canvas.ontouchstart=(e)=>{
    const touch=e.touches[0]//first touch
    canvas.onmousedown(touch)
}
canvas.ontouchmove=(e)=>{
     const touch=e.touches[0]
    canvas.onmousemove(touch)
}
canvas.ontouchend=(e)=>{
canvas.onmouseup()
}
}

addEventListener()
const drawingPathFunction=(ctx,path,color = "blue")=>{
ctx.strokeStyle=color
ctx.lineWidth=1
ctx.beginPath()
ctx.moveTo(...path[0])
for(let i=1; i<path.length;i++)
    {
        ctx.lineTo(...path[i])
    }
ctx.stroke()

}
const sketch =(ctx,drawingPath,color)=>{
    for(const path of drawingPath){

        drawingPathFunction(ctx,path,color)
    }

}
const draw =()=>{
    context.clearRect(0,0,canvas.width,canvas.height)
    sketch(context, drawingPath, "blue")
    if(drawingPath.length===0){
        undoButton.disabled=true 
    }
else{
    undoButton.disabled=false
}


}
 undoButton.disabled=true
undoButton.onclick=()=>{
    drawingPath.pop()
    draw()
}
/**
 * @desc
 * @param
 * @returns
 */
downloadButton.onclick=()=>{
    // checks for empty canvas download
    if(drawingPath.length===0)
     return alert("no sketch is on canvas")

const tempCanvas=document.createElement("canvas")
tempCanvas.width=canvas.width
tempCanvas.height=canvas.height
// temporary canvas download/
const ctx=tempCanvas.getContext("2d")
ctx.fillStyle="#ffffff"
ctx.fillRect(0,0,tempCanvas.width,tempCanvas.height)
ctx.drawImage(canvas,0,0)// draw what's on the original canvas

const imageFormat="image/jpeg"
const canvasInfo=tempCanvas.toDataURL(imageFormat)
const link=document.createElement("a")
link.href=canvasInfo
link.download="sketch.jpeg"
link.click()
}
draw()
addEventListener()
