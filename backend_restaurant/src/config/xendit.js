// Dummy Xendit Configuration to prevent errors when Xendit code is triggered without credentials
const xenditClient = {
  Invoice: {
    createInvoice: async ({ data }) => {
      console.log('Dummy Xendit Invoice created:', data);
      return {
        id: 'dummy_invoice_' + Math.floor(Math.random() * 1000000),
        status: 'PENDING',
        invoiceUrl: 'javascript:alert("Xendit payments are disabled. Please use cash.")'
      };
    }
  },
  PaymentRequest: {
    createPaymentRequest: async ({ data }) => {
      console.log('Dummy Xendit QR created:', data);
      return {
        id: 'dummy_qr_' + Math.floor(Math.random() * 1000000),
        status: 'ACTIVE',
        paymentMethod: {
          qrCode: {
            channelProperties: {
              qrString: 'dummy_qr_string_data_disabled'
            }
          }
        }
      };
    }
  }
};

module.exports = {
  xenditClient,
  webhookToken: 'dummy_webhook_token'
};
