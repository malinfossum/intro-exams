function selectShowing(showingId) {
    if (showingId !== model.viewState.selectedShowingId) {
        model.viewState.selectedShowingId = showingId;
        model.viewState.selectedSeats = [];
    }
    model.viewState.message = '';
    updateView();
}

function toggleSeat(seatId) {
    const viewState = model.viewState;
    const index = viewState.selectedSeats.indexOf(seatId);
    viewState.message = '';

    if (index !== -1) {
        viewState.selectedSeats.splice(index, 1);
    } else if (isSeatTaken(viewState.selectedShowingId, seatId)) {
        setMessage(`Sete ${seatId} er allerede reservert.`, true);
    } else if (viewState.selectedSeats.length >= model.data.maxSeatsPerReservation) {
        setMessage(`Du kan reservere maks ${model.data.maxSeatsPerReservation} seter om gangen.`, true);
    } else {
        viewState.selectedSeats.push(seatId);
    }
    updateView();
}

function reserve() {
    const viewState = model.viewState;
    const name = viewState.name.trim();
    const phone = viewState.phone.replaceAll(' ', '');
    const takenSeat = viewState.selectedSeats.find((seatId) => isSeatTaken(viewState.selectedShowingId, seatId));

    if (viewState.selectedShowingId === null) {
        setMessage('Velg en forestilling.', true);
    } else if (name === '') {
        setMessage('Fyll inn navn.', true);
    } else if (!/^[0-9]{8}$/.test(phone)) {
        setMessage('Telefonnummeret må bestå av nøyaktig 8 siffer.', true);
    } else if (viewState.selectedSeats.length === 0) {
        setMessage('Velg minst ett sete.', true);
    } else if (viewState.selectedSeats.length > model.data.maxSeatsPerReservation) {
        setMessage(`Du kan reservere maks ${model.data.maxSeatsPerReservation} seter om gangen.`, true);
    } else if (takenSeat !== undefined) {
        setMessage(`Sete ${takenSeat} er allerede reservert.`, true);
    } else {
        const seats = viewState.selectedSeats;
        seats.sort();
        const showing = getSelectedShowing();
        const totalPrice = getTotalPrice(seats, showing);
        const reservation = {
            showingId: viewState.selectedShowingId,
            name: name,
            phone: phone,
            seats: seats,
        };
        model.data.reservations.push(reservation);
        viewState.confirmedReservation = reservation;
        viewState.selectedSeats = [];
        viewState.name = '';
        viewState.phone = '';
        setMessage(`Takk, ${name}! Reservasjonen er bekreftet. ${showing.title}, ${showing.time}. Sete ${seats.join(', ')}. Totalpris: ${totalPrice} kr.`, false);
    }
    updateView();
}

function setMessage(text, isError) {
    model.viewState.message = text;
    model.viewState.isError = isError;
}
