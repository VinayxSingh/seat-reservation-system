const seats = document.querySelectorAll(".seat");

const message = document.getElementById("message");

const LOCK_TIME = 2 * 60 * 1000; // 2 Minutes

// Load seats when page opens
loadSeats();

seats.forEach(seat => {

    seat.addEventListener("click", () => {

        const seatId = seat.dataset.seat;

        let reservations =
        JSON.parse(
            localStorage.getItem("reservations")
        ) || {};

        // Prevent double booking
        if(reservations[seatId])
        {
            message.textContent =
            "Seat Already Locked";

            return;
        }

        // Lock seat
        reservations[seatId] = Date.now();

        localStorage.setItem(
            "reservations",
            JSON.stringify(reservations)
        );

        message.textContent =
        seatId + " Locked Successfully";

        loadSeats();

        console.log(reservations);

    });

});

// Update seat colors
function loadSeats()
{
    let reservations =
    JSON.parse(
        localStorage.getItem("reservations")
    ) || {};

    seats.forEach(seat => {

        const seatId =
        seat.dataset.seat;

        if(reservations[seatId])
        {
            seat.classList.add("locked");
            seat.classList.remove("available");
        }
        else
        {
            seat.classList.add("available");
            seat.classList.remove("locked");
        }

    });
}

// Auto release expired locks
setInterval(() => {

    let reservations =
    JSON.parse(
        localStorage.getItem("reservations")
    ) || {};

    let changed = false;

    for(let seat in reservations)
    {
        if(
            Date.now() -
            reservations[seat]
            > LOCK_TIME
        )
        {
            delete reservations[seat];
            changed = true;
        }
    }

    if(changed)
    {
        localStorage.setItem(
            "reservations",
            JSON.stringify(reservations)
        );

        loadSeats();

        message.textContent =
        "Expired reservations released automatically";
    }

}, 5000);