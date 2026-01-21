AOS.init({ duration: 800, once: true, easing: 'ease-out' });

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
/*
const rooms = [
  { id:'A101', beds:2, ac:true,  cost:6000, available:true,  features:'Attached Bath' },
  { id:'A102', beds:3, ac:false, cost:5600, available:false, features:'Attached Bath' },
  { id:'B201', beds:4, ac:false, cost:5300, available:true,  features:'Attached Bath' },
  { id:'B202', beds:3, ac:false, cost:5600, available:true,  features:'Attached Bath' },
  { id:'C301', beds:1, ac:true,  cost:6200, available:false, features:'Balcony' },
  { id:'C302', beds:2, ac:true,  cost:6000, available:true,  features:'Attached Bath' },
  { id:'D101', beds:2, ac:true,  cost:6000, available:true,  features:'Attached Bath' },
  { id:'D102', beds:3, ac:false, cost:5600, available:false, features:'Attached Bath' },
  { id:'E201', beds:4, ac:false, cost:5300, available:true,  features:'Attached Bath' },
  { id:'E202', beds:3, ac:false, cost:5600, available:true,  features:'Attached Bath' },
  { id:'F301', beds:1, ac:true,  cost:6200, available:false, features:'Balcony' },
  { id:'F302', beds:2, ac:true,  cost:6000, available:true,  features:'Attached Bath' },
];

const grid = document.getElementById('roomsGrid');
const modal = document.getElementById('bookingModal');
const closeModal = document.getElementById('closeModal');
const bookingForm = document.getElementById('bookingForm');
const roomCostInput = document.getElementById('roomCost');

let selectedRoomCost = 0;
let selectedRoomId = null;

rooms.forEach((r, idx) => {
  const avail = r.available ? 'Available' : 'Booked';
  const badge = r.available ? 'badge-green' : 'badge-red';
  const acText = r.ac ? 'AC' : 'Non-AC';

  const card = document.createElement('div');
  card.className = 'glass p-6 text-center';
  card.setAttribute('data-aos', 'zoom-in');
  card.setAttribute('data-aos-delay', String(50 * (idx % 6)));

  card.innerHTML = `
    <h4 class="text-xl font-semibold mb-2 text-indigo-700">Room ${r.id}</h4>
    <p class="text-slate-700 mb-1">${r.beds} Beds • ${acText} • ${r.features}</p>
    <p class="mb-3"><span class="font-semibold">Cost:</span> ₹${r.cost}/month</p>
    <span class="badge ${badge}" data-room="${r.id}">${avail}</span><br/>
    <button ${r.available ? '' : 'disabled'} 
      class="px-4 py-2 rounded text-white ${r.available ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-gray-400 cursor-not-allowed'} mt-2 w-full">
      Book Now
    </button>
  `;

  grid.appendChild(card);

  const btn = card.querySelector('button');
  if (r.available) {
    btn.addEventListener('click', () => {
      selectedRoomCost = r.cost;
      selectedRoomId = r.id;
      roomCostInput.value = `₹${r.cost}`;
      modal.classList.remove('hidden');
      modal.style.display = 'flex';
    });
  }
});

closeModal.addEventListener('click', () => {
  modal.classList.add('hidden');
  modal.style.display = 'none';
  bookingForm.reset();
});

bookingForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const email = document.getElementById('email').value.trim();

  // Basic validation
  if (!name || !mobile || !email) {
    alert('Please fill all fields');
    return;
  }

  try {
    const res = await fetch('http://localhost:3000/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        roomId: selectedRoomId, 
        name, 
        mobile, 
        email, 
        cost: selectedRoomCost 
      }),
    });

    const data = await res.json();

    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Booking failed');
    }

    alert(`Room ${selectedRoomId} booked successfully! Booking ID: ${data.bookingId}`);
    modal.classList.add('hidden');
    modal.style.display = 'none';
    bookingForm.reset();

    // Update room availability in UI
    const badgeElement = document.querySelector(`[data-room="${selectedRoomId}"]`);
    if (badgeElement) {
      badgeElement.textContent = 'Booked';
      badgeElement.classList.remove('badge-green');
      badgeElement.classList.add('badge-red');
      const bookButton = badgeElement.parentElement.querySelector('button');
      if (bookButton) {
        bookButton.disabled = true;
        bookButton.classList.remove('bg-indigo-600', 'hover:bg-indigo-700');
        bookButton.classList.add('bg-gray-400', 'cursor-not-allowed');
      }
    }

  } catch (err) {
    console.error(err);
    alert('Error connecting to server: ' + err.message);
  }
});
*/


// Handle form submission
  document.getElementById('payForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const ts = new Date().toISOString();
    const params = new URLSearchParams({
      name: fd.get('name'),
      sid: fd.get('sid'),
      amount: fd.get('amount'),
      method: fd.get('method'),
      ts
    });
    localStorage.setItem('lastReceipt', params.toString());
    alert('Payment Successful!'); // pop-up message
    e.target.reset();
  });

function populateReceipt() {
    const q = new URLSearchParams(location.search);
    const stored = localStorage.getItem('lastReceipt');
    const params = q.toString() ? q : new URLSearchParams(stored || '');
    
    const dt = params.get('ts') ? new Date(params.get('ts')) : new Date();
    const txn = 'TXN' + Math.floor(100000000 + Math.random()*900000000);

    document.getElementById('rName').textContent = params.get('name') || '-';
    document.getElementById('rSid').textContent = params.get('sid') || '-';
    document.getElementById('rAmt').textContent = params.get('amount') || '-';
    document.getElementById('rDt').textContent = dt.toLocaleString('en-IN', { dateStyle:'medium', timeStyle:'short' });
    document.getElementById('rMethod').textContent = params.get('method') || '-';
    document.getElementById('rTxn').textContent = txn;
  }

  populateReceipt();

// Handle form submission
  document.getElementById('leaveForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Leave request submitted successfully!');
    e.target.reset();
  });

const data = [
    { name:'Sai Darling', id:'HST2025-002', room:'B202' },
    { name:'Bhavii',   id:'HST2025-003', room:'C303' },
    { name:'Surya',   id:'HST2025-001', room:'A101' }
  ];

  const results = document.getElementById('results');

  function render(list){
    results.innerHTML = list.map(s => `
      <div class="glass p-4">
        <h4 class="font-semibold text-indigo-700">👤 ${s.name}</h4>
        <p class="text-sm text-slate-600">ID: ${s.id} • Room: ${s.room}</p>
      </div>
    `).join('');
  }

  render(data);

  document.getElementById('q').addEventListener('input', (e)=>{
    const q = e.target.value.toLowerCase();
    render(data.filter(s => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)));
  });