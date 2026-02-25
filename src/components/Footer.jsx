function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} JobTrack Pro.    Built with React .
        All rights reserved </p>

      <div className="footer-links">
        <a href="https://github.com/ImanAyaz10/jobtrack-pro" target="_blank">GitHub</a>
        <a href="https://www.linkedin.com/in/iman-ayaz-853b3a279/" target="_blank">LinkedIn</a>
      </div>
    </footer>
  );
}

export default Footer;