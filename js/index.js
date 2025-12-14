// View lightbox
var lightContainer = document.getElementById("lightBoxContainer");

function viewBox() {
  lightContainer.classList.replace("d-none", "d-flex");
}
function closeBox() {
  lightContainer.classList.replace("d-flex", "d-none");
  clear()
}


// Vars
var contactImgInput = document.getElementById("contactImg");
var contactNameInput = document.getElementById("userName");
var contactPhoneInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("userEmail");
var contactAddressInput = document.getElementById("userAddress");
var contactGroupInput = document.getElementById("userGroup");
var contactNotesInput = document.getElementById("userNotes");
var contactFavInput = document.getElementById("favCheck");
var contactEmergencyInput = document.getElementById("emergCheck");
var searchInput = document.getElementById("contactSearch");
var contactList;
var myIndex;
var addTitle = document.getElementById("addContact");
var editTitle = document.getElementById("editContact");
var addBt = document.getElementById("addBt");
var editBt = document.getElementById("editBt");
var favCounter = document.getElementById("favCounter");
var emergencyCounter = document.getElementById("emergencyCounter");

updateCounters();

if (localStorage.getItem("contacts") == null) {
  contactList = [];
} else {
  contactList = JSON.parse(localStorage.getItem("contacts"));
  displayContact();
}

// When click Save Contact
function addContact() {
  var contact = {
    image: "images/avatar-4.jpg",
    name: contactNameInput.value,
    phone: contactPhoneInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    notes: contactNotesInput.value,
    fav: contactFavInput.checked,
    emergency: contactEmergencyInput.checked,
  };

  contactList.push(contact);
  displayContact();
  localStorage.setItem("contacts", JSON.stringify(contactList));
  updateCounters();
  clear();

  
}

// Display
function displayContact() {
  var shanta = "";
  var cartona = "";
  var box = "";

  for (var i = 0; i < contactList.length; i++) {
    shanta += `<div class="col-12 col-lg-6">
      <div class="inner">
        <div class="contact-information p-3 bg-white rounded-4">
          <!-- Avatar and Name and mob -->
          <div class="personal-data d-flex align-items-center gap-3">
            <div class="avatar-logo position-relative">
              <img src="images/avatar-4.jpg" alt="avatar" class="w-100" />
              <i id="imageIcon" class="d-none fa-solid fa-2xs fa-star star-icon"></i>
              <i class="d-none fa-solid fa-2xs fa-heart-pulse heart-icon"></i>
            </div>
            <div class="data-name">
              <h3> ${contactList[i].name}</h3>
              <div class="mob-phone d-flex align-items-center gap-2">
                <i class="fa-solid fa-xs fa-phone"></i>
                <span>${contactList[i].phone}</span>
              </div>
            </div>
          </div>
          <!-- email-data -->
          <div class="email-data mt-2 d-flex align-items-center gap-2">
            <i class="fa-solid fa-envelope fa-xs"></i>
            <span>${contactList[i].email}</span>
          </div>
          <!-- Location-data -->
          <div class="location-data mt-2 d-flex align-items-center gap-2">
            <i class="fa-solid fa-location-dot"></i>
            <span>${contactList[i].address}</span>
          </div>
          <!-- other-info -->
          <div class="other-info m-3 d-flex align-items-center gap-3">
            <div id="myGroup" class="group "><span>${contactList[i].group}</span></div>
            <div id="myEmerg" class="emergency "><span>Emergency</span></div>
          </div>
          <!-- Auxiliary means -->
          <div
            class="means mt-4 d-flex align-items-center justify-content-between"
          >
            <div class="communication-means d-flex align-items-center gap-3">
              <a href="tel:${contactList[i].phone}" class="phone-btn">
                <i class="fa-solid fa-phone fa-sm"></i>
              </a>
              <button class="email-btn">
                <i class="fa-solid fa-envelope fa-sm"></i>
              </button>
            </div>
            <div class=" edit-means d-flex align-items-center gap-3">
              <button onclick="clickNotFav()" class="d-none star-btn" id="favBtn">
                <i class="fa-solid fa-star fa-sm"></i>
              </button>
              <button onclick="clickFav()" class="star-gray-btn" id="notFavBtn">
                <i class="fa-regular fa-star fa-sm"></i>
              </button>
              <button class="d-none heart-btn" id="emergencyBtn">
                <i class="fa-solid fa-heart-pulse fa-sm"></i>
              </button>
              <button  class=" heart-gray-btn" id="emergencyBtn">
                <i class="fa-regular fa-heart fa-sm"></i>
              </button>
              <button onclick="edit(${i})" class="pen-btn" id="editeBtn">
                <i class="fa-solid fa-pen fa-sm"></i>
              </button>
              <button onclick="deleteContact(${i})" class="trash-btn" id="deleteBtn">
                <i class="fa-solid fa-trash fa-sm"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].fav == true) {
        cartona += `<div class="col-12">
              <div class="favo-contact p-1 rounded-3 d-flex align-items-center justify-content-between">
                 <div class="inside-card p-2 rounded-3 d-flex align-items-center justify-content-center gap-2">
                      <div class="list-avatar">
                           <img src="images/avatar-4.jpg" alt="avatar" class="w-100 rounded-3">
                         </div>
                <div class="list-content">
              <h2 class="m-0">${contactList[i].name}</h2>
                  <span>${contactList[i].phone}</span>
                              </div>
                  </div>
                 <div class="favo-icon">
                   <i class="fa-solid fa-phone"></i>
                   </div>

               </div>
              </div>`;
          } 
  }

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency == true) {
        box += `<div class="col-12">
                            <div
                              class="emer-contact p-1 rounded-3 d-flex align-items-center justify-content-between"
                            >
                              <div
                                class="inside-card p-2 rounded-3 d-flex align-items-center justify-content-center gap-2"
                              >
                                <div class="list-avatar">
                                  <img
                                    src="images/avatar-4.jpg"
                                    alt="avatar"
                                    class="w-100 rounded-3"
                                  />
                                </div>
                                <div class="list-content">
                                  <h2 class="m-0">${contactList[i].name}</h2>
                                  <span>${contactList[i].phone}</span>
                                </div>
                              </div>
                              <div class="emer-icon">
                                <i class="fa-solid fa-phone"></i>
                              </div>
                            </div>
                          </div>`;
          } 
  }
 


 var totalLenth = contactList.length;
 document.getElementById("mySpan").innerHTML = totalLenth
 document.getElementById("totalCount").innerHTML = totalLenth
 

  document.getElementById("emergBox").innerHTML = box;
  document.getElementById("favCartona").innerHTML = cartona;
  document.getElementById("myRow").innerHTML = shanta;
  lightContainer.classList.replace("d-flex", "d-none");
}

// Search
function SearchContact() {
  var word = searchInput.value;
  
  var shanta = "";
  

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].name.toLowerCase().includes(word.toLowerCase()) || contactList[i].phone.toLowerCase().includes(word.toLowerCase()) ||contactList[i].email.toLowerCase().includes(word.toLowerCase())) {
        shanta += `<div class="col-12 col-lg-6">
      <div class="inner">
        <div class="contact-information p-3 bg-white rounded-4">
          <!-- Avatar and Name and mob -->
          <div class="personal-data d-flex align-items-center gap-3">
            <div class="avatar-logo position-relative">
              <img src="images/avatar-4.jpg" alt="avatar" class="w-100" />
              <i class="fa-solid fa-2xs fa-star star-icon"></i>
              <i class="fa-solid fa-2xs fa-heart-pulse heart-icon"></i>
            </div>
            <div class="data-name">
              <h3> ${contactList[i].name}</h3>
              <div class="mob-phone d-flex align-items-center gap-2">
                <i class="fa-solid fa-xs fa-phone"></i>
                <span>${contactList[i].phone}</span>
              </div>
            </div>
          </div>
          <!-- email-data -->
          <div class="email-data mt-2 d-flex align-items-center gap-2">
            <i class="fa-solid fa-envelope fa-xs"></i>
            <span>${contactList[i].email}</span>
          </div>
          <!-- Location-data -->
          <div class="location-data mt-2 d-flex align-items-center gap-2">
            <i class="fa-solid fa-location-dot"></i>
            <span>${contactList[i].address}</span>
          </div>
          <!-- other-info -->
          <div class="other-info m-3 d-flex align-items-center gap-3">
            <div id="myGroup" class="group "><span>${contactList[i].group}</span></div>
            <div id="myEmerg" class="emergency "><span>Emergency</span></div>
          </div>
          <!-- Auxiliary means -->
          <div
            class="means mt-4 d-flex align-items-center justify-content-between"
          >
            <div class="communication-means d-flex align-items-center gap-3">
              <button class="phone-btn" id="callBtn">
                <i class="fa-solid fa-phone fa-sm"></i>
              </button>
              <button class="email-btn" id="emailBtn">
                <i class="fa-solid fa-envelope fa-sm"></i>
              </button>
            </div>
            <div class=" edit-means d-flex align-items-center gap-3">
              <button class="d-none star-btn" id="favBtn">
                <i class="fa-solid fa-star fa-sm"></i>
              </button>
              <button class="d-none star-gray-btn" id="notFavBtn">
                <i class="fa-regular fa-star fa-sm"></i>
              </button>
              <button class="d-none heart-btn" id="emergencyBtn">
                <i class="fa-solid fa-heart-pulse fa-sm"></i>
              </button>
              <button class="d-none heart-gray-btn" id="emergencyBtn">
                <i class="fa-regular fa-heart fa-sm"></i>
              </button>
              <button onclick="edit(${i})" class="pen-btn" id="editeBtn">
                <i class="fa-solid fa-pen fa-sm"></i>
              </button>
              <button onclick="deleteContact(${i})" class="trash-btn" id="deleteBtn">
                <i class="fa-solid fa-trash fa-sm"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
      
    }  
  }

  
  document.getElementById("myRow").innerHTML = shanta;
}

// Delete Contact
function deleteContact(deletedIndex) {
  contactList.splice(deletedIndex, 1);
  displayContact();
  localStorage.setItem("contacts", JSON.stringify(contactList));
  updateCounters();
}

// Update
function edit(index) {
  myIndex = index;
  contactNameInput.value = contactList[index].name;
  contactPhoneInput.value = contactList[index].phone;
  contactEmailInput.value = contactList[index].email;
  contactAddressInput.value = contactList[index].address;
  contactGroupInput.value = contactList[index].group;
  contactNotesInput.value = contactList[index].notes;
  contactFavInput.checked = contactList[index].fav
  contactEmergencyInput.checked = contactList[index].emergency


    lightContainer.classList.replace("d-none", "d-flex");
    addTitle.classList.add("d-none")
    editTitle.classList.remove("d-none")

    addBt.classList.add("d-none")
    editBt.classList.remove("d-none")
    
}
function update() {
  contactList[myIndex].name = contactNameInput.value;
  contactList[myIndex].phone = contactPhoneInput.value;
  contactList[myIndex].email = contactEmailInput.value;
  contactList[myIndex].address = contactAddressInput.value;
  contactList[myIndex].group = contactGroupInput.value;
  contactList[myIndex].notes = contactNotesInput.value;
  contactList[myIndex].fav = contactFavInput.checked;
  contactList[myIndex].emergency = contactEmergencyInput.checked

    addTitle.classList.remove("d-none")
    editTitle.classList.add("d-none")
    lightContainer.classList.replace("d-flex", "d-none");
    addBt.classList.remove("d-none")
    editBt.classList.add("d-none")

    displayContact(contactList)
    localStorage.setItem("contacts", JSON.stringify(contactList))
    updateCounters();
    clear()
}

// Validation
function validateInputs(element) {
  // console.log(element.id , element.value);
  var regex = {
    userName : /^[A-Za-z\u0600-\u06FF ]{2,50}$/,
    phoneNumber : /^(01|201|\+201)(0|1|2|5)[0-9]{8}$/,
    userEmail : /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  }
  if(regex[element.id].test(element.value) == true){
    element.classList.remove("is-invalid")
    element.nextElementSibling.classList.add("d-none")
  }
  else{
    element.classList.add("is-invalid")
    element.nextElementSibling.classList.remove("d-none")
    
  }
}



// Clear
function clear() {
  contactNameInput.value = null;
  contactPhoneInput.value = null;
  contactEmailInput.value = null;
  contactAddressInput.value = null;
  contactGroupInput.value = null;
  contactNotesInput.value = null;
  contactFavInput.checked = false;
  contactEmergencyInput.checked = false;
}


// update Counters
function updateCounters() {
  var favCount = 0;
  var emergencyCount = 0;


  var contactList = [];

if (localStorage.getItem("contacts") != null) {
  contactList = JSON.parse(localStorage.getItem("contacts"));
}


  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].fav) {
      favCount++;
    }

    if (contactList[i].emergency) {
      emergencyCount++;
    }
  }

  favCounter.innerHTML = favCount;
  emergencyCounter.innerHTML = emergencyCount;
}

