//import { Link } from "react-router-dom";
import "./VolunteerCon.css";

export default function VolunteerCon({ header, footer, onContinue }) {
  return (
    <main className="volunteeracc-confirm" role="status">
      {header && (
        <header className="volunteeracc-confirm-header">{header}</header>
      )}
      <section className="volunteeracc-confirm-body">
        <div className="volunteeracc-confirm-badge" aria-hidden="true">
          <svg width="90" height="76" viewBox="0 0 90 76" fill="currentcolor">
            <path d="M43.29 45.4692C43.7964 45.4692 44.1865 45.27 44.4604 44.8633L52.23 32.877C52.4209 32.5781 52.5039 32.3042 52.5039 32.0469C52.5039 31.3662 52.0059 30.8765 51.3086 30.8765C50.8354 30.8765 50.5366 31.0425 50.2461 31.5073L43.2568 42.564L39.6875 38.0649C39.4136 37.7246 39.1147 37.5669 38.6997 37.5669C37.9941 37.5669 37.4878 38.0649 37.4878 38.7539C37.4878 39.0527 37.5874 39.335 37.8447 39.6338L42.1362 44.9048C42.46 45.2949 42.8169 45.4692 43.29 45.4692Z" />
          </svg>
        </div>
        <h1 className="volunteeracc-confirm-title">Thank you!</h1>
        <p className="volunteeracc-confirm-message">
          You are now eligible to volunteer.
        </p>
        <button
            type="button"
            className="volunteeracc-link"
            onClick={onContinue}
        >
            Return to Homepage
        </button>
      </section>
      {footer && (
        <footer className="volunteeracc-confirm-footer">{footer}</footer>
      )}
    </main>
  );
}