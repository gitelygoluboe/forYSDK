

start()
var level = levels[0]
var statTank = JSON.parse(localStorage.getItem("statTank"))
var yourTank = new Sprayt(['yourTank.jpg'],500,500,80,80,0,0,0,80,80)
yourTank.xp = statTank.xp
yourTank.armor = statTank.armor
yourTank.damage = statTank.damage
yourTank.speed = statTank.speed
yourTank.recharge = statTank.recharge
yourTank.startxp = statTank.xp
yourTank.speedFire = 30
var statGun = typeGuns[0]
var moveYourTank = 0
var rotateYourTank = -5
var rote = 0
var move = 0
function rot(){
    if(!moveYourTank){
        yourTank.rot += rotateYourTank
    }
}
class Fire extends Sprayt{
    constructor(strel, tStrel, images=['fire.png'], width=30, height=30, rot=0, hx=0, hy=0, hWidth=30, hHeight=30){
        var x = strel.x
        var y = strel.y
        super(images, x, y, width, height, rot, hx, hy, hWidth, hHeight)
        this.speed = strel.speedFire
        this.tStrel = tStrel
        this.strel = strel
        this.flyf = 0
        this.mov = 0
        this.ef = 0
        this.canFight = true
        this.start = () => {
            this.mov = setInterval(this.move,50)
        }
        this.fight = () => {
            if(this.canFight){
                this.flyf = setInterval(this.flyFire,50)
                this.ef = setTimeout(()=>{this.endFight('v')},statTank.recharge)
                this.canFight = false
                this.show()
            }
        }
        this.move = () => {
            if(this.flyf == 0){
                this.x = this.strel.x
                this.y = this.strel.y
                this.rot = this.strel.rot
            }
        }
        this.endFight = (pr,cel=0) => {
            clearInterval(this.flyf)
            this.flyf = 0
            this.x = this.strel.x
            this.y = this.strel.y
            this.rot = this.strel.rot
            this.flyf = 0
            this.hide()
            if(pr == 't'){
                yourTank.xp -= statGun.damage+statGun.damage*yourTank.armor
                xpTank.width = xpTank.startWidth*yourTank.xp/yourTank.startxp
                xpTank.x = xpTank.startX-(xpTank.startWidth-xpTank.width)/2
                if(xpTank.width <= 0){
                    xpTank.width = 0
                }
            } else if(pr == 'g'){
                cel.bax()
            } else if(pr == 'v'){
                this.ef = 0
                this.canFight = true
            } else if(pr =='base'){
                base.bax()
            }
        }
        this.flyFire = () => {
            this.x += this.speed*Math.cos(this.rot/180*Math.PI)
            this.y += this.speed*Math.sin(this.rot/180*Math.PI)
            for(var i = 0; i < borders.length; i++){
                var b = borders[i]
                if(b.prostrel == false && (this.x-7.5 > b.x-b.width/2 && this.x-7.5 < b.x+b.width/2 && this.y-7.5 > b.y-b.height/2 && this.y-7.5 < b.y+b.height/2 || 
                    this.x-7.5 > b.x-b.width/2 && this.x-7.5 < b.x+b.width/2 && this.y+7.5 > b.y-b.height/2 && this.y+7.5 < b.y+b.height/2 ||
                    this.x+7.5 > b.x-b.width/2 && this.x+7.5 < b.x+b.width/2 && this.y-7.5 > b.y-b.height/2 && this.y-7.5 < b.y+b.height/2 ||
                    this.x+7.5 > b.x-b.width/2 && this.x+7.5 < b.x+b.width/2 && this.y+7.5 > b.y-b.height/2 && this.y+7.5 < b.y+b.height/2)
                ){
                    if(b.isBase && this.tStrel == 't'){
                        this.endFight('base')
                    } else{
                        this.endFight('b')
                    }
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
        this.start()
    }
}
var fire = new Fire(yourTank,'t')
fire.hide()
var canfight = true
var fireFly = false
var per = 0
function mov(){
    if(moveYourTank == 1){
        yourTank.x += 10*Math.cos(yourTank.rot/180*Math.PI)
        yourTank.y += 10*Math.sin(yourTank.rot/180*Math.PI)
        for(var i = 0; i < borders.length; i++){
            var b = borders[i]
            if(yourTank.x-40 > b.x-b.width/2 && yourTank.x-40 < b.x+b.width/2 && yourTank.y-40 > b.y-b.height/2 && yourTank.y-40 < b.y+b.height/2 || 
                yourTank.x-40 > b.x-b.width/2 && yourTank.x-40 < b.x+b.width/2 && yourTank.y+40 > b.y-b.height/2 && yourTank.y+40 < b.y+b.height/2 ||
                yourTank.x+40 > b.x-b.width/2 && yourTank.x+40 < b.x+b.width/2 && yourTank.y-40 > b.y-b.height/2 && yourTank.y-40 < b.y+b.height/2 ||
                yourTank.x+40 > b.x-b.width/2 && yourTank.x+40 < b.x+b.width/2 && yourTank.y+40 > b.y-b.height/2 && yourTank.y+40 < b.y+b.height/2
            ){
                yourTank.x -= 10*Math.cos(yourTank.rot/180*Math.PI)*statTank.speed
                yourTank.y -= 10*Math.sin(yourTank.rot/180*Math.PI)*statTank.speed
                break
            }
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
                yourTank.x += 10*Math.cos(yourTank.rot/180*Math.PI)*statTank.speed
                yourTank.y += 10*Math.sin(yourTank.rot/180*Math.PI)*statTank.speed
                break
            }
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
        recharge.start()
        fire.fight()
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
    constructor(x, y, width, height, prostrel, images, rot=0, hx=0, hy=0, hWidth=230, hHeight=230, layer=0,image=0){
        super(images, x, y, width, height, rot, hx, hy, hWidth, hHeight)
        this.prostrel = prostrel
        borders.push(this)
    }
}
var guns = []
class Gun extends Sprayt{
    constructor(x,y,type){
        var images = 0
        var gunPar = typeGuns[type]
        super([gunPar.image],x,y,140,100,180,0,0,100,100)
        this.xp = gunPar.xp
        this.xpStart = this.xp
        this.recharge = gunPar.recharge
        this.speedFire = gunPar.speedFire
        this.damage = gunPar.damage
        this.roteGun = 0
        this.fireGo = 0
        this.start = () =>{
            this.roteGun = setInterval(this.rotGun,50)
            this.fireGo = setInterval(this.fire.fight,7000)
        }
        this.rotGun = () => {
            var priK = this.x-yourTank.x
            var proK = yourTank.y-this.y
            var gip = Math.sqrt(priK**2+proK**2)
            if(yourTank.x < this.x){
                this.rot = 180-Math.asin(proK/gip)*180/Math.PI
            } else {
                this.rot = Math.asin(proK/gip)*180/Math.PI
            }
        }
        this.bax = () => {
            this.xp -= yourTank.damage
            if(this.xp <= 0){
                this.xp = 0
                var posThisGun = guns.indexOf(this)
                guns.splice(posThisGun,1)
                clearInterval(this.roteGun)
                clearInterval(this.fireGo)
            }
            this.xpBar.width = this.xpBar.startWidth*this.xp/this.xpStart
            this.xpBar.x = this.xpBar.startX-(this.xpBar.startWidth-this.xpBar.width)/2
        }
        this.xpBar = new Sprayt(['xpGun.png'],this.x,this.y-100,150,30,0,0,0,0,0)
        this.xpBar.startWidth = 150
        this.xpBar.startX = this.x
        guns.push(this)
        this.fire = new Fire(this,'g')
    }
}
for(var b = 0; b < level.borders.length; b++){
    var borderPar = level.borders[b];
    var border = new Border(borderPar.x, borderPar.y, borderPar.width, borderPar.height, borderPar.prostrel, [borderPar.image])
}
for(var g = 0; g < level.guns.length; g++){
    var gunPar = level.guns[g]
    var gun = new Gun(gunPar.x,gunPar.y,gunPar.typeGun)
    gun.start()
}
var xpTank = new Sprayt(['xp.png'],270,60,500,70,0,0,0,0,0)
xpTank.startWidth = 500
xpTank.startX = 270
basePar = level.base
var base = new Sprayt([basePar.image],basePar.x,basePar.y,basePar.width,basePar.height)
base.xp = basePar.xp
base.startXp = base.xp
base.armor = basePar.armor
base.isBase = true
base.prostrel = false
borders.push(base)
base.bax = () => {
    base.xp -= yourTank.damage-yourTank.damage*base.armor
    baseXp.width = baseXp.startWidth*base.xp/base.startXp
    baseXp.x = baseXp.startX-(baseXp.startWidth-baseXp.width)/2
}
var baseXp = new Sprayt(['xpGun.png'],base.x,base.y-base.height/2+30,300,30)
baseXp.startWidth = baseXp.width
baseXp.startX = baseXp.x
var recharge = new Sprayt(['rech.png'],1300,50,300,70)
recharge.per = 0
recharge.add = () => {
    recharge.width += 50/yourTank.recharge*300
    recharge.x = 1150 + recharge.width/2
    if(recharge.width == 300){
        clearInterval(recharge.per)
        recharge.per = 0
    }
}
recharge.start = () => {
    if(fire.canFight){
        recharge.width = 0
        recharge.x -= 200
        recharge.per = setInterval(recharge.add,50)
    }
}