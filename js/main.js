
var searchInput = document.getElementById('searchInput')
var rowData = document.getElementById('rowData')
var favoritesList = document.getElementById('favoritesList')
var emergencyList = document.getElementById('emergencyList')


var totalContacts = document.getElementById('totalContacts')
var favoritesCount = document.getElementById('favoritesCount')
var emergencyCount = document.getElementById('emergencyCount')
var contactsCount = document.getElementById('contactsCount')

var saveContactBtn = document.getElementById('saveContactBtn')
var updateContactBtn = document.getElementById('updateContactBtn')
var addContactModal = document.getElementById('addContactModal')


var fullName = document.getElementById('fullName')
var phoneNumber = document.getElementById('phoneNumber')
var emailAddress = document.getElementById('emailAddress')
var address = document.getElementById('address')
var group = document.getElementById('group')
var notes = document.getElementById('notes')
var isFavorite = document.getElementById('isFavorite')
var isEmergency = document.getElementById('isEmergency')


var storageKey = 'contacts' 
var contactsList = []

if (localStorage.getItem(storageKey) != null) {
  contactsList = JSON.parse(localStorage.getItem(storageKey))
}

function displayContacts (term) {
  term = (term || '').toLowerCase().trim() 

  var cartona = ''

  for (var i = 0; i < contactsList.length; i++) {
    
    if (
      term != '' &&
      !contactsList[i].name.toLowerCase().includes(term) &&
      !contactsList[i].phone.includes(term) &&
      !contactsList[i].email.toLowerCase().includes(term)
    ) {
      continue
    }

    cartona += `
      <div class="col-md-6">
        <div class="contact-card">
          <div class="contact-header">
<div class="contact-avatar bg-primary ${
      contactsList[i].isFavorite ? 'favorite' : ''
    } ${contactsList[i].isEmergency ? 'emergency' : ''}">         
  ${contactsList[i].name.slice(0, 2).toUpperCase()}
            </div>
            <div class="contact-info">
              <h4>${contactsList[i].name}</h4>
            </div>
          </div>
<div class="contact-details">
  <div class="contact-detail phone">
    <i class="fas fa-phone"></i>
    <span>${contactsList[i].phone}</span>
  </div>
  <div class="contact-detail email">
    <i class="fas fa-envelope"></i>
    <span>${contactsList[i].email}</span>
  </div>
  <div class="contact-detail address">
    <i class="fas fa-map-marker-alt"></i>
    <span>${contactsList[i].address}</span>
  </div>
</div>


          <div class="contact-tags">
  <span class="tag ${contactsList[i].group}">${contactsList[i].group}</span>
  ${
    contactsList[i].isEmergency
      ? '<span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span>'
      : ''
  }
</div>
          <div class="contact-actions">
            <a class="contact-action call" title="Call" href="tel:${
              contactsList[i].phone
            }">
  <i class="fas fa-phone"></i>
</a>
<a class="contact-action email" title="Email" href="mailto:${
      contactsList[i].email
    }">
  <i class="fas fa-envelope"></i>
</a>
            <button class="contact-action favorite ${
              contactsList[i].isFavorite ? 'active' : ''
            }" title="Favorite" onclick="toggleFavorite(${i})">
  <i class="${contactsList[i].isFavorite ? 'fas' : 'far'} fa-star"></i>
</button>
<button class="contact-action emergency ${
      contactsList[i].isEmergency ? 'active' : ''
    }" title="Emergency" onclick="toggleEmergency(${i})">
  <i class="${contactsList[i].isEmergency ? 'fas' : 'far'} fa-heart"></i>
</button>
            <button class="contact-action" title="Edit" onclick="editContact(${i})">
              <i class="fas fa-edit"></i>
            </button>
            <button class="contact-action delete" title="Delete" onclick="deleteContact(${i})">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `
  }


  if (cartona == '') {
    cartona =
      '<div class="col-12"><p class="alert alert-danger text-center">No contacts found</p></div>'
  }

  rowData.innerHTML = cartona
  updateCounters()
  displaySidebar()
}

function updateCounters () {
  var favCount = 0
  var emCount = 0

  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].isFavorite) {
      favCount++
    }
    if (contactsList[i].isEmergency) {
      emCount++
    }
  }

  totalContacts.innerHTML = contactsList.length
  contactsCount.innerHTML = contactsList.length
  favoritesCount.innerHTML = favCount
  emergencyCount.innerHTML = emCount
}


function displaySidebar () {
  var favBox = ''
  var emBox = ''

  for (var i = 0; i < contactsList.length; i++) {
  
    var sideCard = `
      <div class="sidebar-contact-card">
        <div class="sidebar-contact-avatar" style="background: #3b82f6">
          ${contactsList[i].name.slice(0, 2).toUpperCase()}
        </div>
        <div class="sidebar-contact-info">
          <h5>${contactsList[i].name}</h5>
          <p>${contactsList[i].phone}</p>
        </div>
       <a class="sidebar-call-btn CLASS_NAME" href="tel:${
         contactsList[i].phone
       }">
  <i class="fas fa-phone"></i>
</a>
      </div>
    `

    if (contactsList[i].isFavorite) {
      favBox += sideCard.replace('CLASS_NAME', 'favorites-call')
    }
    if (contactsList[i].isEmergency) {
      emBox += sideCard.replace('CLASS_NAME', 'emergency-call')
    }
  }

  favoritesList.innerHTML = favBox
  emergencyList.innerHTML = emBox
}

function saveContacts () {
  localStorage.setItem(storageKey, JSON.stringify(contactsList))
}
var nameRegex = /^[A-Za-z\u0600-\u06FF ]{2,30}$/
var phoneRegex = /^01[0125][0-9]{8}$/
var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/


displayContacts()

// ===== دالة تفضية الفورم =====
function clearForm () {
  fullName.value = ''
  phoneNumber.value = ''
  emailAddress.value = ''
  address.value = ''
  group.value = ''
  notes.value = ''
  isFavorite.checked = false
  isEmergency.checked = false
  resetValidation()
  editIndex = -1
  addContactModalLabel.innerHTML = 'Add New Contact'
  saveContactBtn.classList.remove('d-none')
  updateContactBtn.classList.add('d-none')
}


function addContact () {
  var nameOk = validateInput(nameRegex, fullName)
  var phoneOk = validateInput(phoneRegex, phoneNumber)
  var emailOk = validateInput(emailRegex, emailAddress)

  if (!nameOk || !phoneOk || !emailOk) {
    Swal.fire({
      icon: 'error',
      title: 'Invalid data',
      text: 'Please fix the fields marked in red.'
    })
    return
  }
  var contact = {
    name: fullName.value.trim(),
    phone: phoneNumber.value.trim(),
    email: emailAddress.value.trim(),
    address: address.value,
    group: group.value || 'other', 
    notes: notes.value,
    isFavorite: isFavorite.checked,
    isEmergency: isEmergency.checked
  }

  
  contactsList.push(contact)
  saveContacts()

  
  displayContacts()

  
  clearForm()
  bootstrap.Modal.getOrCreateInstance(addContactModal).hide()

 
  Swal.fire({
    icon: 'success',
    title: 'Contact Added!',
    text: 'The contact has been added successfully.',
    timer: 2000,
    showConfirmButton: false
  })
}

function deleteContact (index) {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Do you really want to delete ' + contactsList[index].name + '?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Yes, delete it!'
  }).then(function (result) {
    if (result.isConfirmed) {
      contactsList.splice(index, 1)
      saveContacts()
      displayContacts()

      Swal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'The contact has been deleted.',
        timer: 1500,
        showConfirmButton: false
      })
    }
  })
}

function toggleFavorite (index) {
  contactsList[index].isFavorite = !contactsList[index].isFavorite
  saveContacts()
  displayContacts(searchInput.value)
}


function toggleEmergency (index) {
  contactsList[index].isEmergency = !contactsList[index].isEmergency
  saveContacts()
  displayContacts(searchInput.value)
}

saveContactBtn.addEventListener('click', addContact)


function validateInput (regex, input) {
  if (regex.test(input.value.trim())) {
    input.classList.add('is-valid')  
    input.classList.remove('is-invalid')
    return true
  } else {
    input.classList.add('is-invalid')
    input.classList.remove('is-valid')
    return false
  }
}


function resetValidation () {
  var inputs = [fullName, phoneNumber, emailAddress]
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].classList.remove('is-valid', 'is-invalid')
  }
}


addContactModal.addEventListener('hidden.bs.modal', clearForm)


fullName.addEventListener('input', function () {
  validateInput(nameRegex, fullName)
})
phoneNumber.addEventListener('input', function () {
  validateInput(phoneRegex, phoneNumber)
})
emailAddress.addEventListener('input', function () {
  validateInput(emailRegex, emailAddress)
})

var addContactModalLabel = document.getElementById('addContactModalLabel')
var editIndex = -1


function editContact (index) {
  editIndex = index 

  fullName.value = contactsList[index].name
  phoneNumber.value = contactsList[index].phone
  emailAddress.value = contactsList[index].email
  address.value = contactsList[index].address
  group.value = contactsList[index].group
  notes.value = contactsList[index].notes
  isFavorite.checked = contactsList[index].isFavorite
  isEmergency.checked = contactsList[index].isEmergency

  
  addContactModalLabel.innerHTML = 'Edit Contact'
  saveContactBtn.classList.add('d-none')
  updateContactBtn.classList.remove('d-none')

  bootstrap.Modal.getOrCreateInstance(addContactModal).show()
}

function updateContact () {
  var nameOk = validateInput(nameRegex, fullName)
  var phoneOk = validateInput(phoneRegex, phoneNumber)
  var emailOk = validateInput(emailRegex, emailAddress)

  if (!nameOk || !phoneOk || !emailOk) {
    Swal.fire({
      icon: 'error',
      title: 'Invalid data',
      text: 'Please fix the fields marked in red.'
    })
    return
  }


  contactsList[editIndex] = {
    name: fullName.value.trim(),
    phone: phoneNumber.value.trim(),
    email: emailAddress.value.trim(),
    address: address.value,
    group: group.value || 'other',
    notes: notes.value,
    isFavorite: isFavorite.checked,
    isEmergency: isEmergency.checked
  }

  saveContacts()
  displayContacts()
  bootstrap.Modal.getOrCreateInstance(addContactModal).hide()

  Swal.fire({
    icon: 'success',
    title: 'Contact Updated!',
    text: 'The contact has been updated successfully.',
    timer: 2000,
    showConfirmButton: false
  })
}

updateContactBtn.addEventListener('click', updateContact)


searchInput.addEventListener('input', function () {
  displayContacts(searchInput.value)
})
