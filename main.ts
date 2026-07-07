let movestsc = 0
let MainSprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . 2 2 . . 2 2 . 2 2 2 2 2 2 . 
    . . 2 2 . . 2 2 . 2 2 2 2 2 2 . 
    . . 2 2 . . 2 2 . . . 2 2 . . . 
    . . 2 2 . . 2 2 . . . 2 2 . f . 
    . . 2 2 2 2 2 2 . . . 2 2 . f . 
    . . 2 2 . . 2 2 . . . 2 2 . f . 
    . . 2 2 . . 2 2 . . . 2 2 . . . 
    . . 2 2 . . 2 2 . . . 2 2 . f . 
    . . . . . . . . . . . 2 2 . . . 
    9 9 9 9 9 9 9 . . . . 2 2 . . . 
    9 9 9 9 9 9 9 . . 2 2 2 2 2 2 . 
    9 9 9 9 9 9 9 . . 2 2 2 2 2 2 . 
    9 9 9 9 9 9 9 . . . . . . . . . 
    9 9 9 9 9 9 9 . . . . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(MainSprite)
movestsc += 1
forever(function () {
    console.log(movestsc)
})
