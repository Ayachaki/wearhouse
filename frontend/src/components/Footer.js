import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-columns">
          <div className="footer-column">
            <h3>HELP</h3>
            <ul>
              <li><a href="#size-guide">SIZE GUIDE</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>CUSTOMER SERVICE</h3>
            <ul>
              <li><a href="#contact">CONTACT</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>COMPANY</h3>
            <ul>
              <li><a href="#about">ABOUT US</a></li>
              <li><a href="#stores">STORES</a></li>
              <li><a href="#careers">WORK WITH US</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>SOCIAL</h3>
            <ul>
              <li><a href="#instagram" target="_blank" rel="noopener noreferrer">INSTAGRAM</a></li>
              <li><a href="#tiktok" target="_blank" rel="noopener noreferrer">TIKTOK</a></li>
              <li><a href="#facebook" target="_blank" rel="noopener noreferrer">FACEBOOK</a></li>
              <li><a href="#twitter" target="_blank" rel="noopener noreferrer">TWITTER</a></li>
              <li><a href="#pinterest" target="_blank" rel="noopener noreferrer">PINTEREST</a></li>
              <li><a href="#youtube" target="_blank" rel="noopener noreferrer">YOUTUBE</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-legal">
            <a href="#terms">TERMS OF USE</a>
            <span className="separator">|</span>
            <a href="#privacy">PRIVACY POLICY</a>
            <span className="separator">|</span>
            <a href="#cookies">COOKIES POLICY</a>
            <span className="separator">|</span>
            <a href="#cookie-settings">COOKIES SETTINGS</a>
          </div>
          <div className="footer-locale">
            <span className="locale-icon">🌐</span>
            <span>MOROCCO</span>
            <span className="separator">|</span>
            <span>ENGLISH</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

