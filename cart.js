(function () {
  const STORAGE_KEY = 'bugdata-cart-v1';
  const LAST_ORDER_KEY = 'bugdata-last-order-v1';
  const PAYNOW_URL = 'https://www.paynow.co.zw/bug';
  const OPT_IN_TEXT = 'I agree to receive occasional email updates about Bugdata services and continuity offers. This is optional and does not affect my order.';
  const PRODUCTS = {
    'website-design-zw': { id: 'website-design-zw', title: 'Website design + eligible Zimbabwean domain', price: 24.99, currency: 'USD' },
    'website-design-com': { id: 'website-design-com', title: 'Website design + .com domain', price: 50, currency: 'USD' }
  };
  const hasSupabase = window.supabase && window.BUGDATA_SUPABASE_URL && window.BUGDATA_SUPABASE_PUBLISHABLE_KEY;
  const client = hasSupabase ? (window.BUGDATA_SUPABASE_CLIENT || (window.BUGDATA_SUPABASE_CLIENT = window.supabase.createClient(window.BUGDATA_SUPABASE_URL, window.BUGDATA_SUPABASE_PUBLISHABLE_KEY))) : null;
  const $ = (selector) => document.querySelector(selector);
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const money = (value, currency = 'USD') => `${currency} ${Number(value).toFixed(2)}`;
  let isSubmitting = false;
  let currentOrder = null;

  const toast = (message) => {
    let element = document.querySelector('.toast');
    if (!element) { element = document.createElement('div'); element.className = 'toast'; document.body.appendChild(element); }
    element.textContent = message;
    element.classList.add('show');
    clearTimeout(element._timer);
    element._timer = setTimeout(() => element.classList.remove('show'), 4200);
  };

  const setCheckoutStatus = (message, kind = '') => {
    const element = $('#checkoutStatus');
    if (element) { element.textContent = message; element.className = `notice ${kind}`; }
  };

  const readCart = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(value) ? value.filter((item) => PRODUCTS[item.id] && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 20) : [];
    } catch { return []; }
  };

  const writeCart = (cart) => { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); render(); };
  const total = (cart) => cart.reduce((sum, item) => sum + PRODUCTS[item.id].price * item.quantity, 0);
  const count = (cart) => cart.reduce((sum, item) => sum + item.quantity, 0);
  const productRows = (cart) => cart.map((item) => ({ ...item, product: PRODUCTS[item.id], lineTotal: PRODUCTS[item.id].price * item.quantity }));

  function renderBadge(cart) {
    document.querySelectorAll('[data-cart-count]').forEach((element) => { element.textContent = count(cart); element.hidden = count(cart) === 0; });
  }

  function render() {
    const cart = readCart();
    renderBadge(cart);
    const list = $('#cartList');
    if (!list) return;
    if (!cart.length) {
      list.innerHTML = '<li><div><strong>Your cart is empty</strong><small>Add the $24.99 eligible Zimbabwe-domain offer from the website offers page to begin checkout.</small></div></li>';
    } else {
      list.innerHTML = productRows(cart).map(({ id, quantity, product, lineTotal }) => `<li class="cart-row"><div><strong>${escapeHtml(product.title)}</strong><small>${money(product.price, product.currency)} each</small></div><div class="cart-controls"><button class="button ghost small" type="button" data-cart-change="${id}" data-delta="-1" aria-label="Decrease ${escapeHtml(product.title)} quantity">−</button><span aria-label="Quantity">${quantity}</span><button class="button ghost small" type="button" data-cart-change="${id}" data-delta="1" aria-label="Increase ${escapeHtml(product.title)} quantity">+</button><strong>${money(lineTotal, product.currency)}</strong><button class="button ghost small" type="button" data-cart-remove="${id}">Remove</button></div></li>`).join('');
    }
    const subtotal = $('#cartSubtotal');
    if (subtotal) subtotal.textContent = money(total(cart), cart[0] ? PRODUCTS[cart[0].id].currency : 'USD');
    const button = $('#checkoutButton');
    if (button) {
      button.disabled = !cart.length || isSubmitting;
      button.textContent = isSubmitting ? 'Creating order…' : 'Create PayNow order';
    }
  }

  function addToCart(id) {
    if (!PRODUCTS[id]) return;
    const cart = readCart();
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.quantity = Math.min(existing.quantity + 1, 20);
    else cart.push({ id, quantity: 1 });
    writeCart(cart);
    toast(`${PRODUCTS[id].title} added to cart.`);
  }

  function readLastOrder() {
    if (currentOrder && currentOrder.reference && currentOrder.savedAt && Date.now() - currentOrder.savedAt <= 24 * 60 * 60 * 1000) return currentOrder;
    try {
      const order = JSON.parse(sessionStorage.getItem(LAST_ORDER_KEY) || 'null');
      if (!order || !order.reference || !order.savedAt || Date.now() - order.savedAt > 24 * 60 * 60 * 1000) return null;
      return order;
    } catch { return null; }
  }

  function showOrderConfirmation(order) {
    currentOrder = order;
    const panel = $('#orderConfirmation');
    if (!panel) return;
    const reference = $('#orderReference');
    const amount = $('#orderAmount');
    const paynowLink = $('#paynowLink');
    const helpLink = $('#guestOrderHelp');
    const options = $('#postPurchaseChoices');
    const submittedButton = $('#paymentSubmittedButton');
    if (reference) reference.textContent = order.reference;
    if (amount) amount.textContent = money(order.amount, order.currency || 'USD');
    if (paynowLink) paynowLink.href = PAYNOW_URL;
    if (helpLink) helpLink.href = `https://wa.me/263717051860?text=${encodeURIComponent(`Hello Bugdata, please check my guest order ${order.reference}. I have submitted payment for manual reconciliation.`)}`;
    const nameInput = $('#buyerName');
    const emailInput = $('#buyerEmail');
    if (nameInput && order.customer_name) nameInput.value = order.customer_name;
    if (emailInput && order.customer_email) emailInput.value = order.customer_email;
    const optInName = $('#postPurchaseName');
    const optInEmail = $('#postPurchaseEmail');
    if (optInName) optInName.value = order.customer_name || '';
    if (optInEmail) optInEmail.value = order.customer_email || '';
    if (options) options.hidden = true;
    if (submittedButton) { submittedButton.disabled = false; submittedButton.setAttribute('aria-expanded', 'false'); }
    panel.hidden = false;
    setCheckoutStatus('Order created. Payment is awaiting manual reconciliation; PayNow does not automatically confirm this order.', '');
  }

  async function loadOrderHistory(user) {
    const list = $('#orderHistory');
    if (!list || !client || !user) return;
    const [ordersResponse, paymentsResponse] = await Promise.all([
      client.from('orders').select('id,description,amount,currency,status,paynow_reference,created_at').eq('client_id', user.id).order('created_at', { ascending: false }).limit(50),
      client.from('payments').select('order_id,status,provider_reference,created_at').order('created_at', { ascending: false }).limit(100)
    ]);
    if (ordersResponse.error || paymentsResponse.error) { list.innerHTML = '<li><div><strong>Order history unavailable</strong><small>Sign in again and retry. You can still keep using guest checkout.</small></div></li>'; return; }
    const paymentMap = new Map((paymentsResponse.data || []).map((payment) => [payment.order_id, payment]));
    if (!ordersResponse.data.length) { list.innerHTML = '<li><div><strong>No account-linked orders yet</strong><small>Guest orders are not shown here. Keep the reference from checkout for a status check.</small></div></li>'; return; }
    list.innerHTML = ordersResponse.data.map((order) => {
      const payment = paymentMap.get(order.id);
      const status = payment?.status || order.status;
      return `<li><div><strong>${escapeHtml(order.description)}</strong><small class="ticket-id">${escapeHtml(order.paynow_reference || order.id.slice(0, 8))} · ${new Date(order.created_at).toLocaleDateString()}</small></div><div class="order-meta"><strong>${money(order.amount, order.currency)}</strong><span class="status ${['paid', 'approved'].includes(status) ? 'closed' : ['failed', 'cancelled'].includes(status) ? 'priority' : 'waiting'}">${escapeHtml(status)}</span></div></li>`;
    }).join('');
  }

  async function checkout(event) {
    event.preventDefault();
    if (isSubmitting) return;
    const cart = readCart();
    if (!cart.length) { setCheckoutStatus('Your cart is empty.', 'status priority'); return; }
    if (!client) { setCheckoutStatus('Secure checkout is temporarily unavailable. Please try again shortly or contact Bugdata.', 'status priority'); return; }
    const form = $('#checkoutForm');
    if (form && !form.reportValidity()) return;
    const customerName = $('#buyerName')?.value.trim() || '';
    const customerEmail = $('#buyerEmail')?.value.trim() || '';
    if (!customerName || !customerEmail) { setCheckoutStatus('Enter your name and email to create the order. No account is needed.', 'status priority'); return; }

    let user = null;
    try { const authResult = await client.auth.getUser(); user = authResult?.data?.user || null; } catch { /* Guest checkout remains available if auth lookup fails. */ }
    isSubmitting = true;
    form?.setAttribute('aria-busy', 'true');
    render();
    setCheckoutStatus('Validating the item and creating your order…');
    try {
      const { data, error } = await client.functions.invoke('create-order', {
        body: { items: cart.map(({ id, quantity }) => ({ id, quantity })), customer_name: customerName, customer_email: customerEmail }
      });
      if (error || data?.error) {
        setCheckoutStatus(data?.error || error?.message || 'Checkout could not be started. Your cart is still saved; please try again.', 'status priority');
        return;
      }
      if (!data?.reference || !Number.isFinite(Number(data.amount)) || Number(data.amount) <= 0 || data.payment_mode !== 'manual') {
        setCheckoutStatus('The order response was incomplete. Your cart is still saved; please try again.', 'status priority');
        return;
      }
      const order = {
        order_id: data.order_id,
        reference: String(data.reference),
        amount: Number(data.amount),
        currency: data.currency === 'USD' ? 'USD' : 'USD',
        customer_name: customerName,
        customer_email: customerEmail.toLowerCase(),
        savedAt: Date.now()
      };
      localStorage.removeItem(STORAGE_KEY);
      try { sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order)); } catch { /* The current page still displays the order details. */ }
      render();
      showOrderConfirmation(order);
      if (user) await loadOrderHistory(user);
      toast(`Order ${order.reference} created. Payment is pending manual reconciliation.`);
    } catch (error) {
      setCheckoutStatus(error?.message || 'Checkout could not be started. Your cart is still saved; please try again.', 'status priority');
    } finally {
      isSubmitting = false;
      form?.removeAttribute('aria-busy');
      render();
    }
  }

  async function recordPostPurchaseInterest(event) {
    event.preventDefault();
    const form = $('#postPurchaseInterestForm');
    const status = $('#postPurchaseStatus');
    const button = form?.querySelector('button[type="submit"]');
    if (!client) { if (status) status.textContent = 'Email-update registration is unavailable right now. Your order is unaffected.'; return; }
    const order = readLastOrder();
    const email = $('#postPurchaseEmail')?.value.trim().toLowerCase() || '';
    const name = $('#postPurchaseName')?.value.trim() || order?.customer_name || '';
    const consent = $('#postPurchaseConsent')?.checked === true;
    if (!order) { if (status) status.textContent = 'The order reference is not available in this browser tab. Your purchase is unaffected.'; return; }
    if (!consent) { if (status) status.textContent = 'Tick the optional consent box if you want Bugdata email updates.'; return; }
    if (!email) { if (status) status.textContent = 'Enter a valid email address for the optional updates.'; return; }
    const recordedKey = `bugdata-interest-recorded:${order.reference}`;
    try {
      if (sessionStorage.getItem(recordedKey)) { if (status) status.textContent = 'Your update request has already been recorded in this browser session.'; return; }
    } catch { /* Continue; the database insert remains authoritative. */ }
    const originalText = button?.textContent;
    if (button) { button.disabled = true; button.textContent = 'Recording your choice…'; }
    if (status) status.textContent = 'Recording your optional email-update request…';
    try {
      const { error } = await client.from('signup_activity').insert({
        category: 'service',
        action: 'interest',
        email,
        full_name: name,
        detail: {
          interest: 'continuity_and_newsletter_updates',
          order_reference: order.reference,
          consent: true,
          consent_text: OPT_IN_TEXT,
          consented_at: new Date().toISOString()
        },
        source: 'post-purchase-checkout'
      });
      if (error) throw error;
      try { sessionStorage.setItem(recordedKey, 'true'); } catch { /* Opt-in is already saved remotely. */ }
      if (status) status.textContent = 'Your request was recorded for Bugdata follow-up. Automated newsletter delivery is not configured yet; your order status remains separate.';
      if (form) form.hidden = true;
    } catch (error) {
      if (status) status.textContent = error?.message || 'Your update request could not be recorded. Your order is unaffected; please try again later.';
      if (button) { button.disabled = false; button.textContent = originalText || 'Request email updates'; }
    }
  }

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const addButton = target.closest('[data-add-cart]');
    const changeButton = target.closest('[data-cart-change]');
    const removeButton = target.closest('[data-cart-remove]');
    const submittedButton = target.closest('#paymentSubmittedButton');
    if (addButton) { addToCart(addButton.dataset.addCart); return; }
    if (changeButton) {
      const cart = readCart();
      const item = cart.find((entry) => entry.id === changeButton.dataset.cartChange);
      if (item) { item.quantity = Math.max(0, Math.min(20, item.quantity + Number(changeButton.dataset.delta))); writeCart(cart.filter((entry) => entry.quantity > 0)); }
      return;
    }
    if (removeButton) { writeCart(readCart().filter((item) => item.id !== removeButton.dataset.cartRemove)); return; }
    if (submittedButton) {
      const options = $('#postPurchaseChoices');
      if (options) options.hidden = false;
      submittedButton.setAttribute('aria-expanded', 'true');
      submittedButton.disabled = true;
      const status = $('#postPurchaseStatus');
      if (status) status.textContent = 'Thanks for letting Bugdata know. This does not confirm payment; the order stays pending until a team member manually reconciles it.';
    }
  });

  window.addEventListener('storage', render);
  $('#checkoutForm')?.addEventListener('submit', checkout);
  $('#postPurchaseInterestForm')?.addEventListener('submit', recordPostPurchaseInterest);
  render();
  const lastOrder = readLastOrder();
  if (lastOrder) showOrderConfirmation(lastOrder);
  if (client) {
    client.auth.getUser().then(({ data: { user } }) => { if (user) loadOrderHistory(user); }).catch(() => {});
    client.auth.onAuthStateChange((_event, session) => {
      if (session?.user) loadOrderHistory(session.user);
      else if ($('#orderHistory')) $('#orderHistory').innerHTML = '<li><div><strong>Account-linked history is optional</strong><small>Guest orders are not shown here. Keep your reference from checkout for a status check.</small></div></li>';
    });
  }
})();
