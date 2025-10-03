import React from 'react'
import '../styles/footer.css'

export default function HomeFooter() {
  return (
    <footer className="footer">
      <div className="footer-cols">
        <div>
          <h4>Policy Info</h4>
          <ul>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <h4>FNP Business</h4>
          <ul>
            <li>Decoration Services</li>
            <li>Affiliate Program</li>
            <li>Franchise</li>
          </ul>
        </div>
      </div>
      <p className="footer-bottom">© 2025 FNP Retail Pvt. Ltd. All rights reserved.</p>
    </footer>
  )
}
