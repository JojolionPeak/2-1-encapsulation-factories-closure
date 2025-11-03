const makeCar = (make, model) => {
    return {
        make,
        model,
        color: 'black',
        passengers: [ ],
        paint(color) {
            this.color = color
        },
        addPassenger(passenger) {
            this.passengers.push(passenger)
        }
    }
}
//add a method called paint that changes the color of the car
//add a method called addpassenger that adds a passenger to the passenger array
