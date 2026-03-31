/**
 * This project moves the top servo into position to allow alignment with forward
 */
input.onButtonPressed(Button.A, function () {
    mbit_Robot.look(mbit_Robot.enLook.Left)
    basic.showArrow(ArrowNames.East)
})
input.onButtonPressed(Button.AB, function () {
    mbit_Robot.look(mbit_Robot.enLook.Forward)
    basic.showArrow(ArrowNames.North)
})
input.onButtonPressed(Button.B, function () {
    mbit_Robot.look(mbit_Robot.enLook.Right)
    basic.showArrow(ArrowNames.West)
})
basic.showIcon(IconNames.Asleep)
basic.forever(function () {
	
})
