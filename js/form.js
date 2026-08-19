// Replace YOUR_WEB3FORMS_KEY: go to https://web3forms.com,
// enter deepajoshi0411@gmail.com and copy the access key into contact.html

function initForm() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const catalogBtn = document.getElementById('catalogBtn');
  if (catalogBtn) {
    catalogBtn.addEventListener('click', () => {
      const catalogNote = document.getElementById('catalogNote');
      const messageEl = document.getElementById('fmessage');
      if (catalogNote) catalogNote.classList.add('show');
      if (messageEl) messageEl.focus();
    });
  }

  const inquiryForm = document.getElementById('inquiryForm');
  if (!inquiryForm) return;

  inquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    if (!btn) return;
    btn.textContent = 'Sending…';
    btn.disabled = true;

    const data = new FormData(this);
    data.append('Full Name',        document.getElementById('fname').value);
    data.append('Company',          document.getElementById('fcompany').value);
    data.append('Country',          document.getElementById('fcountry').value);
    data.append('Email',            document.getElementById('femail').value);
    data.append('Product Interest', document.getElementById('fproduct').value);
    data.append('Quantity',         document.getElementById('fqty').value);
    data.append('Message',          document.getElementById('fmessage').value);

    fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          document.getElementById('formSuccess').classList.add('show');
          this.reset();
        } else {
          alert('Could not send: ' + json.message);
        }
        btn.textContent = 'Send Inquiry';
        btn.disabled = false;
      })
      .catch(() => {
        alert('Network error — please email info@virajkeshavinternational.com directly.');
        btn.textContent = 'Send Inquiry';
        btn.disabled = false;
      });
  });
}
