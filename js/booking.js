/* Booking multi-step experience */
(() => {
  const root = document.querySelector('[data-booking]');
  if (!root) return;

  const state = { step: 1, service: null, price: 0, date: null, time: null, name:'', email:'', phone:'', notes:'' };
  const steps = root.querySelectorAll('.book-step');
  const sideSteps = root.querySelectorAll('.book-aside .step');
  const success = root.querySelector('.book-success');
  const next = root.querySelector('[data-next]');
  const prev = root.querySelector('[data-prev]');

  function go(n) {
    state.step = Math.max(1, Math.min(4, n));
    steps.forEach(s => s.classList.toggle('active', +s.dataset.step === state.step));
    sideSteps.forEach(s => s.classList.toggle('active', +s.dataset.step <= state.step));
    prev.style.visibility = state.step === 1 ? 'hidden' : 'visible';
    next.querySelector('span').textContent = state.step === 4 ? 'Confirm Booking' : 'Continue';
    validate();
  }

  function validate() {
    let ok = false;
    if (state.step === 1) ok = !!state.service;
    if (state.step === 2) ok = !!state.date && !!state.time;
    if (state.step === 3) ok = state.name && /\S+@\S+\.\S+/.test(state.email) && state.phone.length >= 6;
    if (state.step === 4) ok = true;
    next.disabled = !ok;
    next.style.opacity = ok ? 1 : .4;
    next.style.pointerEvents = ok ? 'auto' : 'none';
  }

  // service cards
  root.querySelectorAll('.svc-card').forEach(c => c.addEventListener('click', () => {
    root.querySelectorAll('.svc-card').forEach(x => x.classList.remove('selected'));
    c.classList.add('selected');
    state.service = c.dataset.name;
    state.price = +c.dataset.price;
    validate();
  }));

  // calendar
  const cal = root.querySelector('.cal');
  const calTitle = root.querySelector('.cal-title');
  let view = new Date(); view.setDate(1);
  function renderCal() {
    cal.innerHTML = '';
    const mNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    calTitle.textContent = `${mNames[view.getMonth()]} ${view.getFullYear()}`;
    ['S','M','T','W','T','F','S'].forEach(d => { const h=document.createElement('div'); h.className='h'; h.textContent=d; cal.append(h); });
    const start = view.getDay();
    const days = new Date(view.getFullYear(), view.getMonth()+1, 0).getDate();
    for (let i=0;i<start;i++) cal.append(document.createElement('div'));
    const today = new Date(); today.setHours(0,0,0,0);
    for (let d=1; d<=days; d++) {
      const b = document.createElement('button'); b.textContent = d;
      const dt = new Date(view.getFullYear(), view.getMonth(), d);
      if (dt < today || dt.getDay() === 0) b.disabled = true;
      b.addEventListener('click', () => {
        cal.querySelectorAll('button').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected');
        state.date = dt.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
        validate();
      });
      cal.append(b);
    }
  }
  root.querySelector('[data-prev-month]')?.addEventListener('click', () => { view.setMonth(view.getMonth()-1); renderCal(); });
  root.querySelector('[data-next-month]')?.addEventListener('click', () => { view.setMonth(view.getMonth()+1); renderCal(); });
  renderCal();

  // time slots
  const slots = ['9:30 AM','10:30 AM','11:30 AM','1:00 PM','2:00 PM','3:00 PM','4:30 PM','5:30 PM','6:30 PM'];
  const slotsEl = root.querySelector('.slots');
  slots.forEach(s => {
    const b = document.createElement('button'); b.textContent = s;
    b.addEventListener('click', () => {
      slotsEl.querySelectorAll('button').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected'); state.time = s; validate();
    });
    slotsEl.append(b);
  });

  // form
  ['name','email','phone','notes'].forEach(k => {
    const el = root.querySelector(`[name=${k}]`);
    el?.addEventListener('input', () => { state[k] = el.value.trim(); validate(); });
  });

  next.addEventListener('click', () => {
    if (state.step === 4) {
      // submit
      root.querySelector('.book-form-shell').style.display = 'none';
      root.querySelector('.book-aside').style.display = 'none';
      success.classList.add('show');
      const sum = success.querySelector('.summary');
      sum.innerHTML = `
        <div><span>Service</span><strong>${state.service}</strong></div>
        <div><span>Date</span><strong>${state.date}</strong></div>
        <div><span>Time</span><strong>${state.time}</strong></div>
        <div><span>Guest</span><strong>${state.name}</strong></div>
        <div><span>Total</span><strong>$${state.price}</strong></div>`;
      window.toast?.('Booking confirmed — confirmation email sent.');
      return;
    }
    if (state.step === 3) {
      // populate review
      const r = root.querySelector('.review');
      r.innerHTML = `
        <div class="summary">
          <div><span>Service</span><strong>${state.service}</strong></div>
          <div><span>Date</span><strong>${state.date}</strong></div>
          <div><span>Time</span><strong>${state.time}</strong></div>
          <div><span>Name</span><strong>${state.name}</strong></div>
          <div><span>Email</span><strong>${state.email}</strong></div>
          <div><span>Phone</span><strong>${state.phone}</strong></div>
          <div><span>Total</span><strong>$${state.price}</strong></div>
        </div>`;
    }
    go(state.step + 1);
  });
  prev.addEventListener('click', () => go(state.step - 1));

  go(1);
})();