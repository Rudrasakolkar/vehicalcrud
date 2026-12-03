
const cl = console.log;

const vehicleForm = document.getElementById("vehicleForm");

const vehicleIdcontroller = document.getElementById("vehicleId");
const vehicleNamecontroller = document.getElementById("vehicleName");
const vehicleNumbercontroller = document.getElementById("vehicleNumber");
const vehicleBrandcontroller = document.getElementById("vehicleBrand");
const vehiclePricecontroller = document.getElementById("vehiclePrice");
const fuelTypecontroller = document.getElementById("fuelType");
const modelYearcontroller = document.getElementById("modelYear");

const vehiclecontroller = document.getElementById("vehicleContainer");

const submitbtncontroller = document.getElementById("submitBtn");
const cancelbtncontroller = document.getElementById("cancelBtn");



let vehicles = [

    {
        id: "1",
        vehicleId: "101",
        vehicleName: "Swift",
        vehicleNumber: "MH24AB1234",
        vehicleBrand: "Maruti Suzuki",
        vehiclePrice: 750000,
        fuelType: "Petrol",
        modelYear: 2023
    },

    {
        id: "2",
        vehicleId: "102",
        vehicleName: "Creta",
        vehicleNumber: "MH12CD5678",
        vehicleBrand: "Hyundai",
        vehiclePrice: 1200000,
        fuelType: "Diesel",
        modelYear: 2024
    },

    {
        id: "3",
        vehicleId: "103",
        vehicleName: "Nexon",
        vehicleNumber: "MH14EF9012",
        vehicleBrand: "Tata",
        vehiclePrice: 950000,
        fuelType: "Electric",
        modelYear: 2025
    }

];


let editid = null;



// READ FUNCTION
// ==================================

function renderUI(arr) {

    let result = "";

    arr.forEach((ele, i) => {

        result += `

            <tr class="text-center">

                <td>${i + 1}</td>

                <td>${ele.vehicleId}</td>
                <td>${ele.vehicleName}</td>
                <td>${ele.vehicleNumber}</td>
                <td>${ele.vehicleBrand}</td>
                <td>₹${ele.vehiclePrice}</td>
                <td>${ele.fuelType}</td>
                <td>${ele.modelYear}</td>

                <td>

                    <button onclick="onEdit('${ele.id}')"
                        class="btn btn-primary btn-sm">

                        Edit

                    </button>

                </td>

                <td>

                    <button onclick="onDelete('${ele.id}')"
                        class="btn btn-danger btn-sm">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

    if (arr.length === 0) {

        result = `
            <tr>
                <td colspan="10" class="text-center">
                    No Vehicles Available!
                </td>
            </tr>
        `;

    }


    vehiclecontroller.innerHTML = result;

}


renderUI(vehicles);



// CREATE AND UPDATE
// ==================================

function onVehicleAdd(eve) {

    eve.preventDefault();


    let newVehicle = {

        id: editid !== null ? editid : Date.now().toString(),

        vehicleId: vehicleIdcontroller.value,
        vehicleName: vehicleNamecontroller.value,
        vehicleNumber: vehicleNumbercontroller.value.toUpperCase(),
        vehicleBrand: vehicleBrandcontroller.value,
        vehiclePrice: Number(vehiclePricecontroller.value),
        fuelType: fuelTypecontroller.value,
        modelYear: Number(modelYearcontroller.value)

    };


    if (editid !== null) {

        let index = vehicles.findIndex((ele) => {

            return ele.id === editid;

        });


        if (index !== -1) {

            vehicles[index] = newVehicle;

            alert("Vehicle Updated Successfully!");

        }

        editid = null;

        submitbtncontroller.innerText = "Add Vehicle";
        cancelbtncontroller.style.display = "none";

    }

    else {

        vehicles.push(newVehicle);

        alert("Vehicle Added Successfully!");

    }

    renderUI(vehicles);
    vehicleForm.reset();

}


// EDIT VEHICLE
// ==================================

function onEdit(id) {

    let vehicle = vehicles.find((ele) => {

        return ele.id === id;

    });


    if (vehicle) {

        vehicleIdcontroller.value = vehicle.vehicleId;
        vehicleNamecontroller.value = vehicle.vehicleName;
        vehicleNumbercontroller.value = vehicle.vehicleNumber;
        vehicleBrandcontroller.value = vehicle.vehicleBrand;
        vehiclePricecontroller.value = vehicle.vehiclePrice;
        fuelTypecontroller.value = vehicle.fuelType;
        modelYearcontroller.value = vehicle.modelYear;


        editid = id;

        submitbtncontroller.innerText = "Update Vehicle";
        cancelbtncontroller.style.display = "inline-block";

    }

}

// Delete VEHICLE
// ==================================

function onDelete(id) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this vehicle?"
    );
    if (confirmDelete) {

        vehicles = vehicles.filter((ele) => {

            return ele.id !== id;

        });
        if (editid === id) {

            oncancelEdit();

        }


        renderUI(vehicles);
        alert("Vehicle Deleted Successfully!");

    }

}

// ==================================
// cancel VEHICLE
// ==================================

function oncancelEdit() {

    editid = null;

    vehicleForm.reset();

    submitbtncontroller.innerText = "Add Vehicle";
    cancelbtncontroller.style.display = "none";

}

vehicleForm.addEventListener("submit", onVehicleAdd);
cancelbtncontroller.addEventListener("click", oncancelEdit);
