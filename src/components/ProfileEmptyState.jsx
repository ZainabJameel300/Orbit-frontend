import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function ProfileEmptyState({ icon, title, description }) {
  return (
    <section className="profile-empty-state" role="status">
      <span className="profile-empty-icon" aria-hidden="true">
        <FontAwesomeIcon icon={icon} />
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

export default ProfileEmptyState;
