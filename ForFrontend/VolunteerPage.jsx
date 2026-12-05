import { Link } from "react-router-dom";
import "./VolunteerPage.css";

// Gianna - import logout button
import LogoutButton from "../LogoutButton";

// Gianna - added logout button inside last return statement line 147

//The svg provided by figma to import the manage shift, schedule shift, and check in icons provided on
//the wireframe.
function CheckInIcon() {
  return (
    <svg
      width="58"
      height="55"
      viewBox="0 0 58 55"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        fill="black"
        d="M6.04167 5.72917H31.4167V29.7917H6.04167V5.72917ZM10.875 10.3125V25.2083H26.5833V10.3125H10.875ZM36.25 
      5.72917H51.9583V20.625H36.25V5.72917ZM41.0833 10.3125V16.0417H47.125V10.3125H41.0833ZM14.5 13.75H22.9583V21.7708H14.5V13.75ZM44.7083 
      25.2083H51.9583V29.7917H44.7083V25.2083ZM6.04167 34.375H21.75V49.2708H6.04167V34.375ZM36.25 25.2083H41.0833V29.7917H36.25V25.2083ZM10.875 
      38.9583V44.6875H16.9167V38.9583H10.875ZM36.25 34.375H51.9583V49.2708H36.25V34.375ZM41.0833 38.9583V44.6875H47.125V38.9583H41.0833ZM26.5833 
      38.9583V34.375H31.4167V38.9583H26.5833ZM26.5833 49.2708V42.3958H31.4167V49.2708H26.5833Z"
      />
    </svg>
  );
}
function ScheduleIcon() {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        fill="black"
        d="M51 51C59.2843 51 66 44.2843 66 36C66 27.7157 59.2843 21 51 21C42.7157 
       21 36 27.7157 36 36C36 44.2843 42.7157 51 51 51ZM53.25 30C53.25 28.7574 52.2426 
       27.75 51 27.75C49.7574 27.75 48.75 28.7574 48.75 30V35.5385C48.75 36.0798 48.9452 
       36.603 49.2997 37.0121L52.2997 40.4736C53.1135 41.4126 54.5345 41.5141 55.4736 40.7003C56.4126 
       39.8865 56.5141 38.4655 55.7003 37.5264L53.25 34.6991V30Z"
      />
      <path
        opacity="0.5"
        fill-rule="evenodd"
        clip-rule="evenodd"
        fill="black"
        d="M3.75 21C3.75 19.7574 4.75736 18.75 6 18.75H30C31.2426 18.75 32.25 19.7574 32.25 21C32.25 22.2426 
        31.2426 23.25 30 23.25H6C4.75736 23.25 3.75 22.2426 3.75 21ZM3.75 36C3.75 34.7574 4.75736 33.75 6 33.75H24C25.2426 
        33.75 26.25 34.7574 26.25 36C26.25 37.2426 25.2426 38.25 24 38.25H6C4.75736 38.25 3.75 37.2426 3.75 36ZM3.75 51C3.75 
        49.7574 4.75736 48.75 6 48.75H30C31.2426 48.75 32.25 49.7574 32.25 51C32.25 52.2426 31.2426 53.25 30 53.25H6C4.75736 
        53.25 3.75 52.2426 3.75 51Z"
      />
    </svg>
  );
}
function ManageShiftIcon() {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        stroke-width="6"
        stroke="#0A0A0A"
        d="M36.0004 64.4997C22.5654 64.4997 15.8479 64.4997 11.6742 60.326C7.50042 56.1522 
            7.50042 49.4347 7.50042 35.9997C7.50043 22.5647 7.50043 15.8472 11.6742 11.6734C15.8479 
            7.4997 22.5654 7.4997 36.0004 7.4997C49.4355 7.4997 56.153 7.4997 60.3267 11.6734C64.5004 
            15.8472 64.5004 22.5647 64.5004 35.9997C64.5004 49.4347 64.5004 56.1522 60.3267 60.326C56.153 
            64.4997 49.4354 64.4997 36.0004 64.4997Z"
      />
      <path
        stroke-width="6"
        stroke-linejoin="round"
        stroke="#0A0A0A"
        d="M7.5 24L64.5 24"
      />
      <path
        stroke-width="6"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#0A0A0A"
        d="M33 51L51 51M21 51L24 51"
      />
      <path
        stroke-width="6"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#0A0A0A"
        d="M33 39L51 39M21 39L24 39"
      />
    </svg>
  );
}
function ProfileIcon() {
  return (
    <svg
      width="68"
      height="68"
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="black"
        d="M33.8672 67.7344C52.3945 67.7344 67.7344 52.3613 67.7344 33.8672C67.7344 15.3398 52.3613 
        0 33.834 0C15.3398 0 0 15.3398 0 33.8672C0 52.3613 15.373 67.7344 33.8672 67.7344ZM33.8672 62.0898C18.1953 
        62.0898 5.67773 49.5391 5.67773 33.8672C5.67773 18.1953 18.1621 5.64453 33.834 5.64453C49.5059 5.64453 62.0898 
        18.1953 62.0898 33.8672C62.0898 49.5391 49.5391 62.0898 33.8672 62.0898ZM33.834 32.8379C38.5488 32.8711 42.3672 
        28.8203 42.3672 23.5078C42.3672 18.5273 38.5488 14.4102 33.834 14.4102C29.1191 14.4102 25.3008 18.5273 25.3008 23.5078C25.3008 
        28.8203 29.1191 32.8047 33.834 32.8379ZM18.6602 50.7012H49.0078C50.3359 50.7012 50.9668 49.8047 50.9668 48.6094C50.9668 44.957 
        45.4883 35.5273 33.834 35.5273C22.1797 35.5273 16.7012 44.957 16.7012 48.6094C16.7012 49.8047 17.332 50.7012 18.6602 50.7012Z"
      />
    </svg>
  );
}

const VOLUNTEER_CENTRAL = [
  { label: "Check-In", to: "/check-in", icon: <CheckInIcon /> },
  { label: "Schedule Shift", to: "/scheduleshift", icon: <ScheduleIcon /> },
  { label: "Manage Shift", to: "/manageshift", icon: <ManageShiftIcon /> },
];

export default function VolunteerPage({
  name = "Volunteer Name",
  profileTo = "/profile",
  header,
  footer,
}) {
  return (
    <main className="volunteercentral">
      {header && <header className="volunteercentral_header">{header}</header>}
      <div className="volunteercentral_body">
        <LogoutButton />
        <Link
          className="volunteercentral_user"
          to={profileTo}
          aria-label={`${name}, view profile`}
        >
          <span className="volunteercentral_name">{name}</span>
          <ProfileIcon />
        </Link>
        <ul className="volunteercentral_list">
          {VOLUNTEER_CENTRAL.map((item) => (
            <li key={item.label}>
              <Link className="volunteercentral_card" to={item.to}>
                <span className="volunteercentral_circle">{item.icon}</span>
                <span className="volunteercentral_label">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {footer && <footer className="volunteercentral_footer">{footer}</footer>}
    </main>
  );
}