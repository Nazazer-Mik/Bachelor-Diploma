import { Auth, google } from "googleapis";
import * as nodemailer from "nodemailer";
import fs from "fs";
import { SafeUser } from "../dtos/userDTO";
import GenerateWelcomeEmail from "./MailServiceTemplates/welcome-email";
import GenerateSupportEmail from "./MailServiceTemplates/support-email";

export default class MailService {
  readonly #CREDENTIALS_PATH = "credentials.apps.googleusercontent.com.json";
  credentials: {
    client_id: string;
    client_secret: string;
    redirect_uris: string[];
  };
  googleClient: Auth.OAuth2Client;

  constructor() {
    this.credentials = JSON.parse(
      fs.readFileSync(this.#CREDENTIALS_PATH).toString()
    ).web;

    this.googleClient = new google.auth.OAuth2(
      this.credentials.client_id,
      this.credentials.client_secret,
      this.credentials.redirect_uris[0]
    );

    this.googleClient.setCredentials({
      refresh_token: process.env.REFRESH_TOKEN,
    });
  }

  async sendActivationMail(
    recipientEmail: string,
    activationLink: string,
    name: string
  ) {
    const transport = await this.#initializeTransporter();

    const mailOptions = {
      from: process.env.GMAIL_ACCOUNT,
      to: recipientEmail,
      subject: "Welcome to Take-A-Vote System! This is Activation email",
      text: `Welcome to Take-A-Vote System! Please activate your account by following this link: ${activationLink}`,
      html: GenerateWelcomeEmail(name, activationLink),
    };

    const res = await transport.sendMail(mailOptions);
  }

  async sendSupportEmail(
    subject: string,
    body: string,
    urgent: string,
    userData: SafeUser
  ) {
    const transport = await this.#initializeTransporter();

    const mailOptions = {
      from: process.env.GMAIL_ACCOUNT,
      to: process.env.SUPPORT_ADDRESS,
      subject: `Take-A-Vote SUPPORT: ${subject}`,
      text: body,
      html: GenerateSupportEmail(userData, subject, body, urgent),
    };

    await transport.sendMail(mailOptions);
  }

  async #initializeTransporter() {
    const accessToken = await this.googleClient.getAccessToken();

    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAUTH2",
        user: process.env.GMAIL_ACCOUNT,
        clientId: this.credentials.client_id,
        clientSecret: this.credentials.client_secret,
        refreshToken: process.env.REFRESH_TOKEN,
        accessToken: accessToken,
      },
    } as nodemailer.TransportOptions);
  }
}
