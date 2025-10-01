import React from 'react'
import st11 from "./home.module.css"
import { Link } from "react-router-dom"

const Home = () => {
  return (
    <>
      <div className={st11.image}>
        <img src="\public\home.jpg" alt="" />
      </div>

      <div className={st11.main1}>
        <div className={st11.main1a}>
          <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/frontal-phone-8593952d-720h.png" alt="" />
        </div>
        <div className={st11.main1b}>
          <h1>Protect Your <br /> Privacy</h1>
          <p> SpoofCard gives you the ability to call and text from a virtual number to protect your personal information and privacy. Use as many numbers as you need. It's easy to use and works on any phone. Try it for FREE when you sign up on our mobile apps.</p>
          <Link to="">  <button>Get Started for Free </button> </Link>
          <div className={st11.line}>
            <div className={st11.line1}>

            </div>
            <span>OR</span>
            <div className={st11.line2}>

            </div>
          </div>

          <div className={st11.store}>
            <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/App+Store-274w.png" alt="" />
            <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/Google+Play-276w.png" alt="" />
          </div>
          <span>Trusted by over 6 million people who value their privacy.</span>
        </div>
      </div>

      <div className={st11.main2}>

        <div className={st11.main2a}>
          <h1>PROTECT YOUR PRIVACY <br /> ON EVERY CALL</h1>
          <p>SpoofCard makes it easy to use a second phone number while ensuring your personal information is private and secure. Instantly get a virtual phone number to call and text from or add additional numbers you own (like an office line!) so you can call from that number using your personal device, regardless of where you are.</p>
          <Link to="">   <button> Get Started</button> </Link>
        </div>
        <div className={st11.main2b}>
          <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/two-phones-laying-888e6b64-720w.png" alt="" />
        </div>

      </div>
      <div className={st11.main3}>

        <div className={st11.main3a}>
          <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/recordings-957005c2-531w.png" alt="" />
        </div>
        <div className={st11.main3b}>
          <h1>RECORD YOUR CALLS</h1>
          <p>Sometimes recording your phone calls is necessary to keep people honest and accountable or to get the protection you need. SpoofCard allows you to easily record your phone calls and instantly download them once the call is complete.</p>
        </div>
      </div>

      <div className={st11.main4}>

        <div className={st11.main4a}>
          <h1>CALL STRAIGHT TO VOICEMAIL</h1>
          <p>Calls placed through your virtual phone number on SpoofCard can instantly be sent to a person's voicemail. This allows you to control your day and save time when you need to avoid conversation. Their phone will show a missed call, and you can easily leave a voicemail.</p>
        </div>
        <div className={st11.main4b}>
          <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/voicemail-a69f0bfd-560h.png" alt="" />
        </div>

      </div>

      <div className={st11.main5}>

        <div className={st11.main5a}>
          <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/voice-changer-dfde60f1-522w.png" alt="" />
        </div>
        <div className={st11.main5b}>
          <h1>CONTROL YOUR VOICE </h1>
          <p>SpoofCard is the world's first real-time voice changer. Before placing a phone call, SpoofCard gives you the option to tailor the call by changing your voice to sound like a man or a woman and by adding background sounds.</p>
        </div>
      </div>

      <div className={st11.main6}>

        <div className={st11.main6a}>
          <h1>SEND TEXTS & IMAGES—ANYTIME, ANYWHERE</h1>
          <p>In addition to calling, you can also send text messages and images through a second phone number of your choosing. Simply select from our list of virtual numbers and start the conversation! Our messaging feature is easy to use, accessible from anywhere, and 100% secure. All responses are FREE, and once you’re done with the conversation, simply delete the message to stop receiving replies.</p>
          <Link to="">   <button> Learn More </button> </Link>
        </div>
        <div className={st11.main6b}>
          <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/messages-inbox-563h.png" alt="" />
        </div>

      </div>

      <div className={st11.main7}>
        <center> <h1>6 MILLION USERS </h1> </center>
        <center> <h1> TRUST US</h1> </center>
        <center>   <p>Our customers love SpoofCard for giving them the ability to control their caller ID <br /> and maintain privacy on all of their calls and texts.</p>
        </center>
        <center> <Link to=""> <button>Sign Up for SpoofCard </button></Link> </center>
      </div>

      <div className={st11.main8}>
        <center><img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/icon-rounded-small-140w.png" alt="" /></center>
        <center><h1>Download SpoofCard Today</h1></center>
        <center><p>The best way to use your SpoofCard account from your phone is with our mobile apps.

        </p></center>

        <center>
          <div className={st11.store1}>
            <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/App+Store-274w.png" alt="" />
            <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/Google+Play-276w.png" alt="" />

          </div>
        </center>
      </div>


      <div class={st11.last}>
        <div class={st11.logo_div}>
          <div class={st11.last_logo1}>
            <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/footer-logo-80w.png" alt="" />
            <h5>© 2025 SpoofCard.com</h5>
            <div class={st11.social_media}>
              <div class={st11.facebook}>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-facebook" viewBox="0 0 16 16">
                  <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
                </svg>
              </div>

              <div class={st11.x}>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-twitter-x" viewBox="0 0 16 16">
                  <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
                </svg>
              </div>
              <div class={st11.insta}>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-instagram" viewBox="0 0 16 16">
                  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div class={st11.title1}>
          <h3>GET STARTED</h3>
          <Link> <p>Get Started</p></Link>
          <Link> <p>Pricing</p></Link>
          <Link> <p>Business Pricing</p></Link>
          <Link> <p>Login</p></Link>

        </div>
        <div class={st11.title2}>
          <h3>FEATURES</h3>
          <Link> <p>Change Your Caller ID</p></Link>
          <Link> <p>Texting</p></Link>
          <Link> <p>Record Calls</p></Link>
          <Link>  <p>Straight to Voicemail</p></Link>
          <Link> <p>Disguise Your Voice</p></Link>
        </div>
        <div class={st11.title3}>
          <h3>LEARN MORE</h3>
          <Link><p>Blog</p></Link>
          <Link><p>Support</p></Link>
          <Link> <p>Status</p></Link>
        </div>
        <div class={st11.title4}>
          <h3>ABOUT</h3>
          <Link> <p>Legal</p></Link>
          <Link> <p>Privacy Policy</p></Link>
          <Link> <p>Terms of Service</p></Link>
        </div>

      </div>
    </>
  )
}

export default Home
