const model = {
    app: {},
    viewState: {
        selectedShowingId: null,
        selectedSeats: [],
        name: '',
        phone: '',
        message: '',
        isError: false,
        confirmedReservation: null,
    },
    data: {
        hall: { rows: 'ABCDEF', seatsPerRow: 8 },
        maxSeatsPerReservation: 6,
        showings: [
            { id: 1, title: 'Nordlys', time: 'Fredag 20.11.26 kl. 19:30', price: 140 },
            { id: 2, title: 'Fjellbekken', time: 'Lørdag 21.11.26 kl. 16:00', price: 110 },
            { id: 3, title: 'Siste stopp', time: 'Lørdag 21.11.26 kl. 21:00', price: 140 },
        ],
        reservations: [
            { showingId: 1, name: 'Kari Nordmann', phone: '40000001', seats: ['C4', 'C5', 'C6'] },
            { showingId: 1, name: 'Ola Hansen', phone: '90000002', seats: ['E1', 'E2'] },
            { showingId: 3, name: 'Lise Berg', phone: '40000003', seats: ['A3', 'A4', 'A5', 'A6'] },
            { showingId: 2, name: 'Per Olsen', phone: '90000004', seats: ['D3', 'D4', 'D5', 'D6', 'D7', 'D8'] },
        ],
    },
};
