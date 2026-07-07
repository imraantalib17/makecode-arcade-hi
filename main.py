movestsc = 0
MainSprite = sprites.create(img("""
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
        """),
    SpriteKind.player)
controller.move_sprite(MainSprite)
movestsc += 1

def on_forever():
    print(movestsc)
forever(on_forever)
