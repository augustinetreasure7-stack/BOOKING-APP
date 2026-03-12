const appointments = []; //storage

//this function is to book an appointment
function bookAppointment() {

    const BookingDateTimeInput = document.getElementById('bookingDateTime').value;

    if (BookingDateTimeInput === '') {
        alert('pls, select a date and time')
        return;
    };

    const now = new Date();
    const selectedDateTme = new Date (BookingDateTimeInput);


    if (selectedDateTme < now) {
        alert('you cannot book an appointment in the past');
    }else{
        appointments.push(selectedDateTme);
        displayAppointment();
    };

};


function cancelAppointment(index) {
    appointments.splice(index, 1);
    displayAppointment();
};

//This function is to display all of our appointment lists
function displayAppointment() {
    const appointmentsList = document.getElementById('appointmentsList');
    appointmentsList.textContent = '';


    appointments.forEach((appointment, index)=>{
        const li = document.createElement('li');
        li.textContent = `Appointment on ${appointment.toLocaleString()}`;

        const cancelButton = document.createElement('button');
        cancelButton.textContent = 'cancel';
        cancelButton.onclick = () => cancelAppointment(index);

        li.appendChild(cancelButton);
        appointmentsList.appendChild(li);
    })
}