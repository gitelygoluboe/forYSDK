var mx = 0
var my = 0
var soot = 1.6 
var screenWidth = window.innerWidth
var screenHeight = window.innerHeight
var pix;
if(screenWidth / screenHeight > soot){
    pix = screenHeight/1000
} else{
    pix = screenWidth/1000/soot
}
var sprayts = []
class TextSprayt{
    constructor (x,y,size,font,text,layer = 0){
        this.x = x
        this.y = y
        this.font = size+'px '+font
        this.text = text
        if(layer+1>sprayts.length){
            for(var k = sprayts.length; k < layer+1; k++){
                sprayts.push([])
            }
        }
        sprayts[layer].push(this)
        this.showing = true
        this.hide = () => {this.showing = false}
        this.show = () => {this.showing = true}
    }
}
class Sprayt{
    constructor (images, x, y, width, height, rot=0, hx=0, hy=0, hWidth=0, hHeight=0, layer=0,image=0){
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        this.rot = rot
        this.image = image
        this.hx = hx
        this.hy = hy
        this.hWidth = hWidth
        this.hHeight = hHeight
        this.showing = true
        this.hide = () => {this.showing = false}
        this.show = () => {this.showing = true}
        if(layer+1>sprayts.length){
            for(var k = sprayts.length; k < layer+1; k++){
                sprayts.push([])
            }
        }
        this.images = []
        for(var i = 0; i < images.length; i++){
            var img = new Image()
            img.src = 'images/'+images[i]
            this.images.push(img)
        }
        sprayts[layer].push(this)
        this.get = (pos) => {return this[pos]}
        this.post = (pos,znach) => {this[pos] = znach}
    }
}
document.getElementById("canvas").width = pix*1500
document.getElementById("canvas").height = pix*1000
var stop = 0
var inter = 0
function rend(){
    console.log('z')
    var ctx = document.getElementById("canvas").getContext("2d")
    ctx.fillStyle = 'white'
    ctx.fillRect(0,0,screenWidth,screenHeight)
    for(var i = 0; i < sprayts.length; i++){
        var layer = sprayts[i]
        for(var j = 0; j < layer.length; j++){
            var sp = layer[j]
            if(sp.showing){
                if(sp instanceof Sprayt){
                    ctx.translate(sp.x*pix,sp.y*pix)
                    ctx.rotate(sp.rot/180*Math.PI)
                    ctx.drawImage(sp.images[sp.image], -sp.width/2*pix, -sp.height/2*pix, sp.width*pix, sp.height*pix);
                    ctx.rotate(-sp.rot/180*Math.PI)
                    ctx.translate(-sp.x*pix,-sp.y*pix)
                }
                else{
                    ctx.font = sp.font
                    ctx.fillText(sp.text,sp.x,sp.y)
                }
            }
        }
    }
}
function clik(){
    var cx = mx
    var cy = my
    var en = 0
    for(var i = sprayts.length-1; i > -1; i--){
        var layer = sprayts[i]
        for(var j = layer.length-1; j > -1; j--){
            var sp = layer[j]
            if(sp.showing && (-sp.hx/2+sp.x)*pix < cx && (-sp.hx/2+sp.hWidth+sp.x)*pix > cx && (-sp.y/2+sp.hy)*pix < cy && (-sp.hy/2+sp.hHeight+sp.y)*pix > cy){
                sp.click()
                en = 1
                break
            }
        }
        if(en == 1){
            break
        }
    }
}
function start(){
    inter = setInterval(rend,50)
}
function end(){
    clearInterval(inter)
}


