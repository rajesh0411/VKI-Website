// Replace YOUR_WEB3FORMS_KEY: go to https://web3forms.com,
// enter deepajoshi0411@gmail.com and copy the access key into contact.html

function initForm() {
  document.getElementById('year').textContent = new Date().getFullYear();

  document.getElementById('catalogBtn').addEventListener('click', () => {
    document.getElementById('catalogNote').classList.add('show');
    document.getElementById('fmessage').focus();
  });

  document.getElementById('inquiryForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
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
        alert('Network error — please email virajkeshavinternational@gmail.com directly.');
        btn.textContent = 'Send Inquiry';
        btn.disabled = false;
      });
  });
}
