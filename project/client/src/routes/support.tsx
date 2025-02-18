import { createFileRoute } from "@tanstack/react-router";
import "../styles/support.scss";
import { useForm } from "react-hook-form";
import $api from "../http/axios-client";
import { useState } from "react";
import { SiTicktick } from "react-icons/si";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";

export const Route = createFileRoute("/support")({
  component: RouteComponent,
});

type Inputs = {
  subject: string;
  urgent: string;
  description: string;
};

function RouteComponent() {
  const { register, handleSubmit } = useForm<Inputs>();
  const [reqSent, setReqSent] = useState(false);

  const requestSupport = async (data: Inputs) => {
    await $api.post("support", { ...data });
    setReqSent(true);
  };

  const successWindow = (
    <motion.div
      className="success-window"
      initial={{ transform: "scale(0%)" }}
      animate={{ transform: "scale(100%)" }}
      transition={{ type: "spring", bounce: 0.25 }}
    >
      <SiTicktick />
      <h3>Thank you for your submission!</h3>
      <p>
        Our team has received your request, and we will review it as soon as
        possible.
      </p>
      <p>
        Expect to hear from us shortly. If you have any further questions, feel
        free to reach out.
      </p>
    </motion.div>
  );

  const form = (
    <>
      <h3>Submit a query to our support team</h3>
      <form onSubmit={handleSubmit(requestSupport)}>
        <div>
          <label htmlFor="support-subject">Subject:</label>
          <input
            type="text"
            id="support-subject"
            {...register("subject")}
            required
          />
        </div>

        <div>
          <label>Is your request urgent?</label>
          <br />
          <input
            type="radio"
            id="urgent"
            value={"Yes"}
            {...register("urgent")}
            required
          />
          <label htmlFor="urgent">Yes</label>
          <br />
          <input
            type="radio"
            id="not-urgent"
            value={"No"}
            {...register("urgent")}
            required
          />
          <label htmlFor="not-urgent">No</label>
        </div>

        <div>
          <label htmlFor="support-description">Full description:</label>
          <textarea
            id="support-description"
            {...register("description")}
            required
          />
          <center>
            <button type="submit">Submit</button>
          </center>
        </div>
      </form>
    </>
  );

  return (
    <div className="support">
      <div className="top-welcome">
        <h1>Welcome to our Support Page!</h1>
      </div>

      <div className="description">
        <h3>
          This page is here to assist you in various situations, including:
        </h3>
        <ul>
          <li>
            <strong>Technical Issues:</strong> If you encounter a bug, error, or
            any other technical problem with the platform, we're here to help.
          </li>
          <li>
            <strong>Usage Questions:</strong> Whether you're unsure how to use a
            feature or need guidance on navigating our system, we provide the
            answers you need.
          </li>
          <li>
            <strong>Feedback & Suggestions:</strong> Your input matters! Share
            your thoughts, report an issue, or suggest improvements to help us
            enhance your experience.
          </li>
        </ul>
      </div>

      <div className="form-block">
        <AnimatePresence>{reqSent ? successWindow : form}</AnimatePresence>
      </div>
    </div>
  );
}
