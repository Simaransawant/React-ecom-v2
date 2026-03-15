const smtpConfig = {
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  user: process.env.SMTP_USER,
  password: process.env.SMTP_PASSWORD
};

const sendEmail = async ({ type, to }) => ({ success: true, type, to, configLoaded: Boolean(smtpConfig.host) });

export const smtpService = {
  sendOrderConfirmationEmail(to, orderId) {
    return sendEmail({ type: `Order Confirmation: ${orderId}`, to });
  },
  sendOrderStatusUpdateEmail(to, orderId, status) {
    return sendEmail({ type: `Order Status Update: ${orderId} - ${status}`, to });
  },
  sendShippingUpdateEmail(to, trackingToken) {
    return sendEmail({ type: `Shipping Update: ${trackingToken}`, to });
  }
};
