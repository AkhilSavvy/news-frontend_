export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container" style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "space-between" }}>
        <div style={{ minWidth: 220 }}>
          <h4 style={{ color: "#fff", margin: 0, fontSize: 18, fontWeight: 800 }}>LiveHindustan </h4>
          
        </div>

        <div style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
          <div>
            <h5 style={{ color: "#fff", marginBottom: 8 }}>Quick Links</h5>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h5 style={{ color: "#fff", marginBottom: 8 }}>Sections</h5>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li><a href="/#topnews">Top News</a></li>
              <li><a href="/#sports">Sports</a></li>
              <li><a href="/#business">Business</a></li>
              <li><a href="/#technology">Technology</a></li>
            </ul>
          </div>
        </div>

        <div style={{ minWidth: 160 }}>
          <h5 style={{ color: "#fff", marginBottom: 8 }}>Follow</h5>
          <div style={{ display: "flex", gap: 8 }}>
            <a href="#" aria-label="facebook">Facebook</a>
            <a href="#" aria-label="twitter">Twitter</a>
            <a href="#" aria-label="youtube">YouTube</a>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 18, paddingTop: 16, textAlign: "center" }}>
        <small style={{ color: "#bdbdbd" }}>&copy; {new Date().getFullYear()} NewsPortal. All rights reserved.</small>
      </div>
    </footer>
  );
}
