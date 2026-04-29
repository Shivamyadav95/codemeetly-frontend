import { FaGithub, FaLinkedin } from "react-icons/fa";

function TeamModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const team = [
    {
      name: "Shivam Yadav",
      role: "Full Stack",
      initials: "SY",
      github: "https://github.com/Shivamyadav95",
      linkedin: "https://www.linkedin.com/in/shivam-yadav-sde/"
    },
    {
      name: "Anurag Kushwaha",
      role: "Frontend",
      initials: "AK",
      github: "https://github.com/Anuragk123456",
      linkedin: "https://www.linkedin.com/in/anurag-kushwaha-469217200?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      name: "Subhanshu Pratap Singh",
      role: "Frontend",
      initials: "SP",
      github: "https://github.com/SubhanshuPratapSingh",
      linkedin: "https://www.linkedin.com/in/subhanshu-pratap-singh"
    },
    {
        name: "Saurav Kumar Bichha",
        role: "Backend",
        initials: "SB",
        github: "https://github.com/100raav",
        linkedin: "https://www.linkedin.com/in/saurav-bixa/"
    }
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        <button className="modal-close" onClick={onClose}>×</button>

        <h2>👥 Developers</h2>

        <div className="team-grid">
          {team.map((dev, i) => (
            <div key={i} className="team-card">

              <div className="avatar">{dev.initials}</div>
              <h3>{dev.name}</h3>
              <p>{dev.role}</p>

              <div style={{ marginTop: "10px" }}>
                <div className="team-links">
                <a href={dev.github} target="_blank" rel="noreferrer">
  <FaGithub />
</a>

<a href={dev.linkedin} target="_blank" rel="noreferrer">
  <FaLinkedin />
</a>
</div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default TeamModal;