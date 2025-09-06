start()
var yourTank = new Sprayt(['yourTank.jpg'],500,500,80,80,0,0,0,80,80)
var moveYourTank = 0
var rotateYourTank = -5
var rote = 0
var move = 0
function endFight(v){
    canfight = true
    fireFly = false
    fire.rot = yourTank.rot
    fire.x = yourTank.x
    fire.y = yourTank.y
    clearInterval(fluyinFire)
}
function rot(){
    if(!moveYourTank){
        yourTank.rot += rotateYourTank
        if(!fireFly){
            fire.rot += rotateYourTank
        }
    }
}
class Gun extends Sprayt{
    constructor(strel, tStrel, images=['gun.png'], width=30, height=30, rot=0, hx=0, hy=0, hWidth=30, hHeight=30){
        var x = strel.x
        var y = strel.y
        super(images, x, y, width, height, rot, hx, hy, hWidth, hHeight)
        var flyf = setInterval(this.flyFire,50)
        this.fight = () => {

        }
        this.endFight = () => {

        }
        this.flyFire = () => {
            this.x += 30*Math.cos(this.rot/180*Math.PI)
            this.y += 30*Math.sin(this.rot/180*Math.PI)
            for(var i = 0; i < borders.length; i++){
                var b = borders[i]
                if(this.x-7.5 > b.x-115 && this.x-7.5 < b.x+115 && this.y-7.5 > b.y-115 && this.y-7.5 < b.y+115 || 
                    this.x-7.5 > b.x-115 && this.x-7.5 < b.x+115 && this.y+7.5 > b.y-115 && this.y+7.5 < b.y+115 ||
                    this.x+7.5 > b.x-115 && this.x+7.5 < b.x+115 && this.y-7.5 > b.y-115 && this.y-7.5 < b.y+115 ||
                    this.x+7.5 > b.x-115 && this.x+7.5 < b.x+115 && this.y+7.5 > b.y-115 && this.y+7.5 < b.y+115
                ){
                    this.endFight('b')
                }
            }
            for(var i = 0; i < guns.length; i++){
                var g = guns[i]
                if(this.tStrel == 't' && (this.x-7.5 > g.x-50 && this.x-7.5 < g.x+50 && this.y-7.5 > g.y-50 && this.y-7.5 < g.y+50 || 
                    this.x-7.5 > g.x-50 && this.x-7.5 < g.x+50 && this.y+7.5 > g.y-50 && this.y+7.5 < g.y+50 ||
                    this.x+7.5 > g.x-50 && this.x+7.5 < g.x+50 && this.y-7.5 > g.y-50 && this.y-7.5 < g.y+50 ||
                    this.x+7.5 > g.x-50 && this.x+7.5 < g.x+50 && this.y+7.5 > g.y-50 && this.y+7.5 < g.y+50
                )){
                    this.endFight('g', g)
                }
            }
            var g = yourTank
            if(this.tStrel == 'g' && (this.x-7.5 > g.x-40 && this.x-7.5 < g.x+40 && this.y-7.5 > g.y-40 && this.y-7.5 < g.y+40 || 
                this.x-7.5 > g.x-40 && this.x-7.5 < g.x+40 && this.y+7.5 > g.y-40 && this.y+7.5 < g.y+40 ||
                this.x+7.5 > g.x-40 && this.x+7.5 < g.x+40 && this.y-7.5 > g.y-40 && this.y-7.5 < g.y+40 ||
                this.x+7.5 > g.x-40 && this.x+7.5 < g.x+40 && this.y+7.5 > g.y-40 && this.y+7.5 < g.y+40
            )){
                this.endFight('t')
            }
        }
        
    }
}
var fire = new Sprayt(['fire.png'],500,500,30,30,0,0,0,15,15)
var canfight = true
var fireFly = false
function flyFire(){
    fire.x += 30*Math.cos(fire.rot/180*Math.PI)
    fire.y += 30*Math.sin(fire.rot/180*Math.PI)
    for(var i = 0; i < borders.length; i++){
        var b = borders[i]
        if(fire.x-7.5 > b.x-115 && fire.x-7.5 < b.x+115 && fire.y-7.5 > b.y-115 && fire.y-7.5 < b.y+115 || 
            fire.x-7.5 > b.x-115 && fire.x-7.5 < b.x+115 && fire.y+7.5 > b.y-115 && fire.y+7.5 < b.y+115 ||
            fire.x+7.5 > b.x-115 && fire.x+7.5 < b.x+115 && fire.y-7.5 > b.y-115 && fire.y-7.5 < b.y+115 ||
            fire.x+7.5 > b.x-115 && fire.x+7.5 < b.x+115 && fire.y+7.5 > b.y-115 && fire.y+7.5 < b.y+115
        ){
            endFight()
        }
    }
}
var fluyinFire = 0
var per = 0
function fight(){
    if(canfight){
        fireFly = true
        canfight = false
        per = setTimeout(endFight,1700)
        fluyinFire = setInterval(flyFire,50)
    }
}
function mov(){
    if(moveYourTank == 1){
        yourTank.x += 10*Math.cos(yourTank.rot/180*Math.PI)
        yourTank.y += 10*Math.sin(yourTank.rot/180*Math.PI)
        for(var i = 0; i < borders.length; i++){
            var b = borders[i]
            if(yourTank.x-40 > b.x-115 && yourTank.x-40 < b.x+115 && yourTank.y-40 > b.y-115 && yourTank.y-40 < b.y+115 || 
                yourTank.x-40 > b.x-115 && yourTank.x-40 < b.x+115 && yourTank.y+40 > b.y-115 && yourTank.y+40 < b.y+115 ||
                yourTank.x+40 > b.x-115 && yourTank.x+40 < b.x+115 && yourTank.y-40 > b.y-115 && yourTank.y-40 < b.y+115 ||
                yourTank.x+40 > b.x-115 && yourTank.x+40 < b.x+115 && yourTank.y+40 > b.y-115 && yourTank.y+40 < b.y+115
            ){
                yourTank.x -= 10*Math.cos(yourTank.rot/180*Math.PI)
                yourTank.y -= 10*Math.sin(yourTank.rot/180*Math.PI)
                break
            }
        }
        if(!fireFly){
            fire.x = yourTank.x
            fire.y = yourTank.y
        }
    } else if(moveYourTank == -1){
        yourTank.x -= 10*Math.cos(yourTank.rot/180*Math.PI)
        yourTank.y -= 10*Math.sin(yourTank.rot/180*Math.PI)
        for(var i = 0; i < borders.length; i++){
            var b = borders[i]
            if(yourTank.x-40 > b.x-115 && yourTank.x-40 < b.x+115 && yourTank.y-40 > b.y-115 && yourTank.y-40 < b.y+115 || 
                yourTank.x-40 > b.x-115 && yourTank.x-40 < b.x+115 && yourTank.y+40 > b.y-115 && yourTank.y+40 < b.y+115 ||
                yourTank.x+40 > b.x-115 && yourTank.x+40 < b.x+115 && yourTank.y-40 > b.y-115 && yourTank.y-40 < b.y+115 ||
                yourTank.x+40 > b.x-115 && yourTank.x+40 < b.x+115 && yourTank.y+40 > b.y-115 && yourTank.y+40 < b.y+115
            ){
                yourTank.x += 10*Math.cos(yourTank.rot/180*Math.PI)
                yourTank.y += 10*Math.sin(yourTank.rot/180*Math.PI)
                break
            }
        }
        if(!fireFly){
            fire.x = yourTank.x
            fire.y = yourTank.y
        }
    }
}
rote = setInterval(rot,50)
move = setInterval(mov,50)

document.addEventListener('keydown', function(event) {
    if (event.code == 'KeyA') {
        rotateYourTank = -5
    } else if(event.code == 'KeyD'){
        rotateYourTank = 5
    } else if(event.code == 'KeyW'){
        moveYourTank = 1
    } else if(event.code == 'KeyS'){
        moveYourTank = -1
    } else if(event.code == 'Space'){
        fight()
    }
});
document.addEventListener('keyup', function(event) {
    if(event.code == 'KeyW'){
        moveYourTank = 0
    } else if(event.code == 'KeyS'){
        moveYourTank = 0
    }
});
var borders = []
class Border extends Sprayt{
    constructor(x, y, images=['border.png'], width=230, height=230, rot=0, hx=0, hy=0, hWidth=230, hHeight=230, layer=0,image=0){
        super(images, x, y, width, height, rot, hx, hy, hWidth, hHeight)
        borders.push(this)
    }
}
var border1 = new Border(800,800)
var gun = new Sprayt(['gun.png'], 1350, 300, 140, 100, 180, 0, 0, 100, 100)
var roteGun = setInterval(rotGun,50)
function rotGun(){
    var priK = gun.x-yourTank.x
    var proK = yourTank.y-gun.y
    var gip = Math.sqrt(priK**2+proK**2)
    gun.rot = 2*(180-Math.asin(proK/gip)*180/Math.PI)+Math.asin(proK/gip)*180/Math.PI
}