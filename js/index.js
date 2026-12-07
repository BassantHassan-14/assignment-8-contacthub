var overlay = document.getElementById("modalOverlay");
var nameInput = document.getElementById("fName");
var phoneInput = document.getElementById("phone");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var emergencyInput = document.getElementById("emergency");
var favoriteInput = document.getElementById("favorite");
var bageheart = document.getElementById("badgeHeart");
var searchInput = document.getElementById("search");
var contactList = [];
var currentIndex;
var avatarColors = [
  "linear-gradient(135deg, #ff0066, #c2004f)",
  "linear-gradient(135deg, #00b4db, #0062ff)",
  "linear-gradient(135deg, #7c4dff, #5b21ff)",
  "linear-gradient(135deg, #00b894, #00897b)",
  "linear-gradient(135deg, #ff9800, #f4511e)",
  "linear-gradient(135deg, #e91e63, #9c27b0)",
];

if (localStorage.getItem("contactContainer") !== null) {
  contactList = JSON.parse(localStorage.getItem("contactContainer"));
}
display();

function openModal() {
  overlay.classList.add("active");
}
function closeModal() {
  overlay.classList.remove("active");
  clearForm();
}
function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function clearForm() {
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  searchInput.value = "";
  emergencyInput.checked = false;
  favoriteInput.checked = false;
  currentIndex = undefined;
  document.getElementById("modalTitle").innerHTML = "Add New Contact";
}

function addContact() {
  var contact = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    emergency: emergencyInput.checked,
    favorite: favoriteInput.checked,
    color: Math.floor(Math.random() * avatarColors.length),
  };

  contactList.push(contact);
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
  console.log(contactList);
  display();
  closeModal();
}
function createCard(contact, i) {
  return `<div class="sm:col-12 md:col-6">
                  <div
                    class="contact-card bg-white border border-secondary rounded-9 shadow-sm p-3 mt-6"
                  >
                    <div class="card-top p-3">
                      <div class="d-flex align-items-center gap-4 mb-3">
                        <div class="position-relative flex-shrink-0">
                          <div
                          class="fs-lg avatar rounded-8 fg-white fw-bold d-flex align-items-center justify-content-center"
                          style="background: ${avatarColors[contactList[i].color]}"
                        >
                          ${getInitials(contactList[i].name)}
                        </div>
                          ${
                            contactList[i].favorite
                              ? `<span
                            class="badge-dot badge-star position-absolute rounded-circle border border-2 border-white d-flex align-items-center justify-content-center"
                            ><i
                              class="fa-solid fa-star fa-2xs"
                              style="color: rgb(255, 255, 255)"
                            ></i
                          ></span>`
                              : ""
                          }
                          
                          
                          ${
                            contactList[i].emergency
                              ? `
                            <span class="badge-dot badge-heart position-absolute rounded-circle border border-2 border-white d-flex align-items-center justify-content-center">
                              <i class="fa-solid fa-heart-pulse fa-2xs" style="color: rgb(254, 254, 255)"></i>
                            </span>`
                              : ""
                          }
                        </div>
                        <div>
                          <h2 class="fw-bold fs-md m-0">${contactList[i].name}</h2>
                          <div
                            class="info-row d-flex align-items-center gap-2 mt-1"
                          >
                            <span
                              class="icon-box ib-blue rounded-4 d-flex align-items-center justify-content-center"
                              ><i class="fa-solid fa-phone fa-2xs"></i
                            ></span>
                            <span class="fg-secondary">${contactList[i].phone}</span>
                          </div>
                        </div>
                      </div>

                      <!-- Email -->
                     ${
                       contactList[i].email
                         ? ` <div
                        class="fs-md fg-secondary d-flex align-items-center gap-2"
                      >
                        <span
                          class="icon-box ib-purple rounded-4 d-flex align-items-center justify-content-center"
                          ><i class="fa-solid fa-envelope fa-2xs"></i
                        ></span>
                        <span class="fg-secondary">${contactList[i].email}</span>
                      </div>`
                         : ""
                     }

                      <!-- Address -->
                      ${
                        contactList[i].address
                          ? `<div
                        class="info-row d-flex align-items-center gap-2 pt-3"
                      >
                        <span
                          class="icon-box ib-green rounded-4 d-flex align-items-center justify-content-center"
                          ><i class="fa-solid fa-location-dot fa-2xs"></i
                        ></span>
                        <span class="fg-secondary">${contactList[i].address}</span>
                      </div>`
                          : ""
                      }

                      <!-- Tags -->
                      <div class="d-flex flex-wrap gap-2 mt-3">
                        ${
                          contactList[i].group
                            ? `<span class="fs-xs fw-medium tag-family p-2 rounded-5 d-flex align-items-center">${contactList[i].group}</span>`
                            : ""
                        }
                        ${
                          contactList[i].emergency
                            ? `
                        <span class="fs-xs fw-medium tag-emergency p-2 rounded-5 d-flex align-items-center">
                        <i class="fa-solid fa-heart-pulse fa-xs pe-1"></i> Emergency
                         </span>`
                            : ""
                        }
                      </div>
                    </div>

                    <!-- Actions -->
                    <div
                      class="card-actions border-top border-secondary d-flex align-items-center justify-content-between p-4 mt-2"
                    >
                      <div class="d-flex gap-2">
                       <a
                        href="tel:${contactList[i].phone}"
                        class="act-btn border-0 rounded-3 d-flex align-items-center justify-content-center ab-call text-decoration-none"
                        aria-label="Call"
                      >
                        <i class="fa-solid fa-phone fa-sm"></i>
                      </a>
                      <a
                        href="${contactList[i].email ? "mailto:" + contactList[i].email : "#"}"
                        class="act-btn border-0 rounded-3 d-flex align-items-center justify-content-center ab-mail text-decoration-none"
                        aria-label="Email"
                      >
                        <i class="fa-solid fa-envelope fa-sm"></i>
                      </a>
                      </div>
                      <div class="d-flex gap-2">
                        <button
                        onclick="togglefavorite(${i})"
                          class="act-btn border-0 rounded-3 d-flex align-items-center justify-content-center ab-star ${contactList[i].favorite ? "active" : ""}"
                          aria-label="Favorite"
                        >
                          <i class="${contactList[i].favorite ? "fa-solid fa-star" : "fa-regular fa-star"} fa-sm"></i>
                        </button>
                        <button
                          onclick="toggleEmergency(${i})"
                          class="act-btn border-0 rounded-3 d-flex align-items-center justify-content-center ab-heart ${contactList[i].emergency ? "active" : ""}"
                          aria-label="Emergency contact"
                        >
                          <i class="${contactList[i].emergency ? "fa-solid fa-heart-pulse" : "fa-regular fa-heart"} fa-sm"></i>
                        </button>
                        <button
                        onclick="setUpdate(${i})"
                          class="act-btn border-0 rounded-3 d-flex align-items-center justify-content-center ab-edit"
                          aria-label="Edit"
                        >
                          <i class="fa-solid fa-pencil fa-sm"></i>
                        </button>
                        <button
                        onclick="deleteContact(${i})"
                          class="act-btn border-0 rounded-3 d-flex align-items-center justify-content-center ab-del"
                          aria-label="Delete"
                        >
                          <i class="fa-solid fa-trash fa-sm"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>`;
}

function display() {
  var container = "";
  for (var i = 0; i < contactList.length; i++) {
    container += createCard(contactList[i], i);
  }
  if (contactList.length === 0) {
    container = emptyState(
      "No contacts found",
      'Click "Add Contact" to get started'
    );
  }
  document.getElementById("rowData").innerHTML = container;
  document.getElementById("totalCount").innerHTML = contactList.length;
  document.getElementById("total").innerHTML = contactList.length;
  getFavorit();
  getEmergency();
}

function toggleEmergency(index) {
  contactList[index].emergency = !contactList[index].emergency;
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
  display();
}

function togglefavorite(index) {
  contactList[index].favorite = !contactList[index].favorite;
  localStorage.setItem("contactContainer", JSON.stringify(contactList));

  display();
}

function deleteContact(index) {
  Swal.fire({
    icon: "warning",
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactList[index].name}? This action cannot be undone.`,
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("contactContainer", JSON.stringify(contactList));
      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
      display();
    }
  });
}

function search() {
  var term = searchInput.value;
  var container = "";
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(term.toLowerCase()) ||
      contactList[i].phone.includes(term) ||
      contactList[i].email.includes(term)
    ) {
      container += createCard(contactList[i], i);
    }
  }
  if (container === "") {
    container = emptyState(
      "No contacts found",
      contactList.length === 0
        ? 'Click "Add Contact" to get started'
        : "Try a different name, phone or email"
    );
  }
        document.getElementById("rowData").innerHTML = container;

}

function getFavorit() {
  var containerFav = "";
  var count=0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      count++;
      containerFav += `
        <div class="sm:col-12 md:col-6 contain m-auto py-3 my-3 rounded-5">
          <div class="inner d-flex">
            <div class="d-flex gap-4">
              <div class="avatar2 rounded-5 d-flex justify-content-center align-items-center">
                <p class="fw-semibold fg-white m-0">${getInitials(contactList[i].name)}</p>
              </div>
              <div class="text-start">
                <h2 class="fw-medium fs-sm m-0 fg-black">${contactList[i].name}</h2>
                <span class="fg-secondary fs-xs">${contactList[i].phone}</span>
              </div>
            </div>
            <a href="tel:${contactList[i].phone}" class="iconPhone rounded-5 d-flex align-items-center justify-content-center ms-auto text-decoration-none">
            <i class="fa-solid fa-phone fa-xs"></i>
          </a>
          </div>
        </div>`;
    }
  }

  if (containerFav === "") {
    containerFav = `
      <div class="text-center p-10">
        <p class="fg-secondary">No favorites yet</p>
      </div>`;
  }

  document.getElementById("favoritesCard").innerHTML = containerFav;
  document.getElementById("favCount").innerHTML = count;
}

function getEmergency() {
  var containerEmrg = "";
  var count = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency) {
      count++;
      containerEmrg += `
        <div class="sm:col-12 md:col-6  containEmrg m-auto py-3 my-3 rounded-5">
          <div class="inner d-flex">
            <div class="d-flex gap-4">
              <div class="avatar2 rounded-5 d-flex justify-content-center align-items-center">
                <p class="fw-semibold fg-white m-0">${getInitials(contactList[i].name)}</p>
              </div>
              <div class="text-start">
                <h2 class="fw-medium fs-sm m-0 fg-black">${contactList[i].name}</h2>
                <span class="fg-secondary fs-xs">${contactList[i].phone}</span>
              </div>
            </div>
            <a href="tel:${contactList[i].phone}" class="iconPhoneEmrg rounded-5 d-flex align-items-center justify-content-center ms-auto text-decoration-none">
              <i class="fa-solid fa-phone fa-xs"></i>
            </a>
        
          </div>
        </div>`;
    }
  }

  if (containerEmrg === "") {
    containerEmrg = `
      <div class="text-center p-10">
        <p class="fg-secondary">No emergency contacts</p>
      </div>`;
  }

  document.getElementById("emergencyCard").innerHTML = containerEmrg;
  document.getElementById("emergencyCount").innerHTML = count; 

}

function setUpdate(index) {
  currentIndex = index;
  nameInput.value = contactList[index].name;
  phoneInput.value = contactList[index].phone;
  emailInput.value = contactList[index].email;
  addressInput.value = contactList[index].address;
  groupInput.value = contactList[index].group;
  emergencyInput.checked = contactList[index].emergency;
  favoriteInput.checked = contactList[index].favorite;
  document.getElementById("modalTitle").innerHTML = "Edit Contact";
  openModal();
}

function update() {
  var contact = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    emergency: emergencyInput.checked,
    favorite: favoriteInput.checked,
    color: contactList[currentIndex].color,
  };

  contactList.splice(currentIndex, 1, contact);
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
  console.log(contactList);
  display();
  closeModal();
}

function findDuplicatePhone(phone) {
  return contactList.find(function (c, i) {
    return c.phone === phone && i !== currentIndex;
  });
}
function saveContact() {
  if (
    validation(nameInput, "msgName", true) &&
    validation(phoneInput, "msgPhone", true) &&
    validation(emailInput, "msgEmail", true)
  ) {
    var duplicate = findDuplicatePhone(phoneInput.value.trim());

    if (duplicate) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text:
          "A contact with this phone number already exists: " + duplicate.name,
        confirmButtonText: "OK",
        confirmButtonColor: "#7066e0",
        target: document.getElementById("modalOverlay"),
        heightAuto: false,
      });
      return;
    }

    if (currentIndex === undefined) {
      addContact();
      Swal.fire({
        title: "Added!",
        text: "Contact has been added successfully.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    } else {
      update();
      Swal.fire({
        title: "Updated!",
        text: "Contact has been updated successfully.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  }
}

function validation(element, msgId, showAlert) {
  var text = element.value;
  var msg = document.getElementById(msgId);

  var regex = {
    fName: /^[A-Za-z ]{2,50}$/,
    phone: /^(002|\+2)?01[0125][0-9]{8}$/,
    email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
  };

  var errors = {
    fName: {
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    },
    phone: {
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g. 01012345678)",
    },
    email: {
      title: "Invalid Email",
      text: "Please enter a valid email address",
    },
  };

  if (regex[element.id].test(text)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    msg.classList.add("d-none");
    return true;
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    msg.classList.remove("d-none");

    if (showAlert) {
      Swal.fire({
        icon: "error",
        title: errors[element.id].title,
        text: errors[element.id].text,
        confirmButtonText: "OK",
        confirmButtonColor: "#7066e0",
        target: document.getElementById("modalOverlay"),
        heightAuto: false,
      });
    }
    return false;
  }
}

function emptyState(title, subtitle) {
  return `
    <div class="col-12">
      <div class="empty-state d-flex flex-column align-items-center justify-content-center text-center">
        <div class="empty-icon rounded-7 d-flex align-items-center justify-content-center mb-4">
          <i class="fa-solid fa-address-book fa-2xl"></i>
        </div>
        <p class="fw-medium fs-md fg-secondary m-0">${title}</p>
        <p class="fs-sm empty-sub m-0 mt-1">${subtitle}</p>
      </div>
    </div>`;
}