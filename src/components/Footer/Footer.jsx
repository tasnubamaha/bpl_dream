import React from 'react';

const Footer = () => {
    return (
        <footer className="footer mt-8 sm:footer-horizontal bg-base-200 text-base-content p-10">
  <nav className='ml-24'>
    <h6 className="footer-title">About Us</h6>
    <p className='text-gray-300'>We are a passionate team <br></br> dedicated to providing the best <br></br> services to our customers.</p>
  </nav>
  <nav>
    <h6 className="footer-title">Quick Links</h6>
    <a className="link link-hover text-gray-300">Home</a>
    <a className="link link-hover  text-gray-300">Services</a>
    <a className="link link-hover  text-gray-300">About</a>
    <a className="link link-hover  text-gray-300">Contact</a>
  </nav>
  <form>
    <h6 className="footer-title">Subscribe</h6>
    <fieldset className="w-80">
      <label className='text-gray-300'>Subscribe to our newsletter for the <br></br> latest updates.</label>
      <div className="join mt-4">
        <input
          type="text"
          placeholder="username@site.com"
          className="input input-bordered join-item" />
        <button className="btn btn-soft join-item">Subscribe</button>
      </div>
    </fieldset>
  </form>
</footer>

    );
};

export default Footer;