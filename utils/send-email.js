import dayjs from "dayjs";
import { emailTemplates } from "./email-template.js";
import { accountEmail, transporter } from "../config/nodemailer.js";
export const sendReminderEmail = async ({ to, label, subscription }) => {
  if (!to || !label) return new Error("Missing required parameters");

  const template = emailTemplates.find((t) => t.label === label);

  if (!template) throw new Error("Invalid Email Type");

  const mailInfo = {
    userName: subscription.user.name,
    subscriptionName: subscription.name,
    renewalDate: dayjs(subscription.renewalDate).format("MMM D, YYYY"),
    planName: subscription.name,
    price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`,
    paymentMethod: subscription.paymentMethod,
    accountSettingsLink: "#",
    supportLink: "#",
  };

  const message = template.generateBody(mailInfo);
  const subject = template.generateSubject(mailInfo);

  const mailOptions = {
    from: accountEmail,
    to,
    subject,
    html: message,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) return console.log("EMAIL ERROR:", error);

    console.log("Email sent:", info.response);
  });
};
