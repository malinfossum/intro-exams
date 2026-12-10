function updateView() {
    const focusedId = document.activeElement.id;
    document.getElementById('app').innerHTML = /*HTML*/`
        <main class="page">
            <h1>Kino</h1>
            ${createShowings()}
            <div class="booking">
                <section class="seating">
                    ${createShowingInfo()}
                    ${createHall()}
                    ${createLegend()}
                    ${createSummary()}
                </section>
                <section class="order" aria-labelledby="order-heading">
                    <h2 id="order-heading">Din reservasjon</h2>
                    ${createForm()}
                    ${createMessage()}
                </section>
            </div>
        </main>
    `;
    document.getElementById('announcer').textContent = model.viewState.message;
    if (focusedId !== '') {
        document.getElementById(focusedId)?.focus();
    }
}

function createShowings() {
    let showingsHtml = '';
    for (let i = 0; i < model.data.showings.length; i++) {
        const showing = model.data.showings[i];
        const isSelected = showing.id === model.viewState.selectedShowingId;
        const selectedClass = isSelected ? 'selected' : '';
        showingsHtml += /*HTML*/`
            <button id="showing-${showing.id}" class="showing ${selectedClass}" aria-pressed="${isSelected}" onclick="selectShowing(${showing.id})">
                <span class="showing-title">${showing.title}</span>
                <span class="showing-time">${showing.time}</span>
            </button>
        `;
    }
    return /*HTML*/`
        <div class="showings" role="group" aria-label="Velg forestilling">
            ${showingsHtml}
        </div>
    `;
}

function createShowingInfo() {
    const showing = getSelectedShowing();
    if (showing === null) {
        return /*HTML*/`
            <div class="showing-info">
                <h2>Ingen forestilling valgt</h2>
                <p>Velg en forestilling for å se ledige seter</p>
            </div>
        `;
    }
    return /*HTML*/`
        <div class="showing-info">
            <h2>${showing.title}</h2>
            <p>${showing.time} · ${showing.price} kr per billett</p>
        </div>
    `;
}

function createHall() {
    const showing = getSelectedShowing();
    if (showing === null) {
        return '';
    }
    const hall = model.data.hall;
    let hallHtml = '';
    for (let i = 0; i < hall.rows.length; i++) {
        const row = hall.rows[i];
        let seatsHtml = '';
        for (let number = 1; number <= hall.seatsPerRow; number++) {
            const seatId = row + number;
            const status = getSeatStatus(showing.id, seatId);
            const label = `Rad ${row}, sete ${number}, ${getSeatStatusText(status)}`;
            seatsHtml += /*HTML*/`<button id="seat-${seatId}" class="seat ${status}" aria-label="${label}" title="${label}" onclick="toggleSeat('${seatId}')">${number}</button>`;
        }
        hallHtml += /*HTML*/`
            <div class="row"><span class="row-label" aria-hidden="true">${row}</span>${seatsHtml}</div>
        `;
    }
    return /*HTML*/`
        <div class="screen" aria-hidden="true"></div>
        <div class="screen-label" aria-hidden="true">LERRET</div>
        <div class="hall" role="group" aria-label="Seter, rad A er nærmest lerretet">
            ${hallHtml}
        </div>
    `;
}

function getSeatStatus(showingId, seatId) {
    if (isSeatTaken(showingId, seatId)) {
        return 'taken';
    }
    if (model.viewState.selectedSeats.includes(seatId)) {
        return 'selected';
    }
    return 'free';
}

function getSeatStatusText(status) {
    if (status === 'taken') {
        return 'opptatt';
    }
    if (status === 'selected') {
        return 'valgt';
    }
    return 'ledig';
}

function createLegend() {
    return /*HTML*/`
        <div class="legend">
            <span><span class="seat free" aria-hidden="true"></span>Ledig</span>
            <span><span class="seat selected" aria-hidden="true"></span>Valgt</span>
            <span><span class="seat taken" aria-hidden="true"></span>Opptatt</span>
        </div>
    `;
}

function createSummary() {
    const showing = getSelectedShowing();
    const seats = model.viewState.selectedSeats;
    const count = seats.length;
    const totalPrice = showing === null ? 0 : getTotalPrice(seats, showing);
    const seatList = count === 0 ? '' : ` (${seats.join(', ')})`;
    return /*HTML*/`
        <div class="summary">
            <span>Valgte seter: ${count}${seatList}</span>
            <span>Totalpris: ${totalPrice} kr</span>
        </div>
        <p class="hint">Du kan velge opptil ${model.data.maxSeatsPerReservation} seter per reservasjon.</p>
    `;
}

function createForm() {
    return /*HTML*/`
        <form class="form" onsubmit="reserve(); return false;">
            <label>Navn
                <input id="name-input" type="text" autocomplete="name" aria-required="true" value="${escapeHtml(model.viewState.name)}" oninput="model.viewState.name = this.value">
            </label>
            <label>Telefonnummer
                <input id="phone-input" type="tel" inputmode="numeric" autocomplete="tel-national" aria-required="true" aria-describedby="phone-hint" value="${escapeHtml(model.viewState.phone)}" oninput="model.viewState.phone = this.value">
                <span id="phone-hint" class="hint">8 siffer, for eksempel 912 34 567</span>
            </label>
            <button id="reserve-button" class="reserve" type="submit">Reserver</button>
        </form>
    `;
}

function createMessage() {
    const viewState = model.viewState;
    if (viewState.message === '') {
        return '';
    }
    if (viewState.isError) {
        return /*HTML*/`
            <div class="message">${escapeHtml(viewState.message)}</div>
        `;
    }
    return createConfirmation(viewState.confirmedReservation);
}

function createConfirmation(reservation) {
    const showing = model.data.showings.find((showing) => showing.id === reservation.showingId);
    const totalPrice = getTotalPrice(reservation.seats, showing);
    return /*HTML*/`
        <div class="message success">
            <p class="message-title">Takk, ${escapeHtml(reservation.name)}! Reservasjonen er bekreftet.</p>
            <dl class="receipt">
                <dt>Film</dt>
                <dd><strong>${showing.title}</strong></dd>
                <dt>Tid</dt>
                <dd>${showing.time}</dd>
                <dt>Seter</dt>
                <dd><strong>${reservation.seats.join(', ')}</strong></dd>
                <dt>Totalpris</dt>
                <dd><strong>${totalPrice} kr</strong></dd>
            </dl>
        </div>
    `;
}

function escapeHtml(text) {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}
