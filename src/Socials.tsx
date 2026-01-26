const socials = [
  { label: "GitHub", url: "https://github.com/suryathink" },
  { label: "Frontend Mentor", url: "https://www.frontendmentor.io/profile/suryathink" },
  { label: "LinkedIn", url: "https://linkedin.com/in/suryathink" },
  { label: "Twitter", url: "https://twitter.com" },
  { label: "Instagram", url: "https://instagram.com/suryathinks" },
];

export default function Socials() {
  return (
    <div id="socials">
      {socials.map(({ label, url }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          className="social-link"
        >
          <div className="btn">
            <p>{label}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
