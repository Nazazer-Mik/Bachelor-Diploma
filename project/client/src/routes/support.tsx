import { createFileRoute } from "@tanstack/react-router";
import "../styles/support.scss";

export const Route = createFileRoute("/support")({
  component: RouteComponent,
});

function RouteComponent() {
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
        <h3>Submit a query to our support team</h3>
        <form>
          <div>
            <label htmlFor="support-subject">Subject:</label>
            <input type="text" id="support-subject" required />
          </div>

          <div>
            <label>Is your request urgent?</label>
            <br />
            <input type="radio" id="urgent" name="support-urgency" required />
            <label htmlFor="urgent">Yes</label>
            <br />
            <input
              type="radio"
              id="not-urgent"
              name="support-urgency"
              required
            />
            <label htmlFor="not-urgent">No</label>
          </div>

          <div>
            <label htmlFor="support-description">Full description:</label>
            <textarea id="support-description" required />
            <center>
              <button type="submit">Submit</button>
            </center>
          </div>
        </form>
      </div>
    </div>
  );
}
