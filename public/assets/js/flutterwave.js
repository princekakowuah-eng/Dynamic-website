function payWithFlutterwave({tx_ref, amount, email, phone, name}) {
  FlutterwaveCheckout({
    public_key: window.FLW_PUBLIC_KEY || 'FLWPUBK_TEST-xxx',
    tx_ref, amount, currency: "GHS", country: "GH",
    payment_options: 'mobilemoneyghana, card, ussd',
    customer: { email, phone_number: phone, name },
    customizations: { title: "GlowUp GH", description: "Makeup order", logo: '' },
    callback: function (resp) {
      location.href = '/success.html?ref=' + encodeURIComponent(resp.tx_ref || resp.transaction_id);
    },
    onclose: function() { location.href = '/cancel.html'; }
  });
}
window.payWithFlutterwave = payWithFlutterwave;