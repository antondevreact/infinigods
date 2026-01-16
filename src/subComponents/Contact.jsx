import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RiFacebookBoxLine, RiYoutubeLine, RiGithubLine } from "react-icons/ri";
import { Button } from "../components/Button";
const SubContact = () => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <section id="contact_Mini">
        <div className="super_container">
          <div className="container_1">
            <h3>Let's connect</h3>
            <div>
              <p>Phone</p>
              <span>+91 000 000 0000</span>
            </div>
            <div>
              <p>Email</p>
              <span>rs@gmail.com</span>
            </div>
            <div>
              <p>Address</p>
              <span>House No.123 Sector A-1</span>
            </div>
            <ul>
              <Link to={"/facebook"} target="_blank">
                <RiFacebookBoxLine />
              </Link>
              <Link to={"/facebook"} target="_blank">
                <RiFacebookBoxLine />
              </Link>
              <Link to={"/facebook"} target="_blank">
                <RiFacebookBoxLine />
              </Link>
            </ul>
          </div>

          <div className="container_2">
            <h3>We'd love to hear from you</h3>
            <form>
              <div>
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Email" />
              </div>
              <textarea rows="4" placeholder="Your Message..." />

              <Button
                loading={isLoading}
                onClick={() => setIsLoading((prev) => !prev)}
                type="button"
              >
                SEND
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default SubContact;
