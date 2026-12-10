function getSelectedShowing() {
    for (const showing of model.data.showings) {
        if (showing.id === model.viewState.selectedShowingId) {
            return showing;
        }
    }
    return null;
}

function getTotalPrice(seats, showing) {
    return seats.length * showing.price;
}

function isSeatTaken(showingId, seatId) {
    for (const reservation of model.data.reservations) {
        if (reservation.showingId === showingId && reservation.seats.includes(seatId)) {
            return true;
        }
    }
    return false;
}
