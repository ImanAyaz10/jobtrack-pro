function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} JobTrack Pro.    Built with React .
     All rights reserved </p>

      <div className="footer-links">
        <a href="https://github.com/" target="_blank">GitHub</a>
        <a href="https://linkedin.com/" target="_blank">LinkedIn</a>
      </div>
    </footer>
  );
}

export default Footer;