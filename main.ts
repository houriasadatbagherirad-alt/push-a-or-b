controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (AorB) {
        info.changeScoreBy(1)
    } else {
        info.changeScoreBy(-1)
    }
    AorB = randint(0, 10)
    if (AorB == 0) {
        mySprite.sayText(":)")
        pause(100)
        mySprite.sayText("Push A")
    } else {
        mySprite.sayText(":)")
        pause(100)
        mySprite.sayText("Push B")
    }
})
let AorB = 0
let mySprite: Sprite = null
game.splash("push A or B")
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . c c c c c c c c c c c c . . . 
    c 1 1 1 1 1 1 1 1 1 1 1 1 c . . 
    c d d d d d d d d d d d d c . . 
    c d c c c c c c c c c c d c . . 
    c d b d b b b b b b b b d c . . 
    c d b b b b b b b b b b d c . . 
    c d b b b b b b b b b b d c . . 
    c d b b b b b b b b b b d c . . 
    c 1 b b b b b b b b b b 1 c . . 
    c 1 1 d 1 1 d 1 1 d 1 1 1 c . . 
    c 1 d d d d d d d d d d 1 c . . 
    c 1 d 1 1 d 1 1 d 1 1 d 1 c . . 
    c b b b b b b b b b b b b c . . 
    c c c c c c c c c c c c c c . . 
    `, SpriteKind.Player)
info.startCountdown(15)
AorB = randint(0, 1)
if (AorB == 0) {
    mySprite.sayText("")
    pause(100)
    mySprite.sayText("Push A")
} else {
    mySprite.sayText("")
    pause(100)
    mySprite.sayText("Push B")
}
