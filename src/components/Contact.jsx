const Contact = () => {
  return (
    <>
      <div className="bg-base-300 pb-40" id="contact">
        <div className="container mx-auto px-2">
          <h1 className="text-center text-5xl font-semibold mb-6">Contact US</h1>
          <p className="text-center text-base/snug mb-20 opacity-80">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="card w-96 bg-base-100 card-lg shadow-sm">
              <div className="card-body flex flex-col gap-6">
                <div>
                  <label className="input validator">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </g>
                    </svg>
                    <input type="text" required placeholder="Username" pattern="[A-Za-z][A-Za-z0-9\-]*" minlength="3" maxlength="30" title="Only letters, numbers or dash" />
                  </label>
                </div>
                <div>
                  <label className="input validator">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                      </g>
                    </svg>
                    <input type="email" placeholder="mail@site.com" required />
                  </label>
                </div>
                <div>
                  <textarea className="textarea" placeholder="Message"></textarea>
                </div>
                <div>
                  <button className="btn btn-warning w-full text-white font-semibold">Send Email</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
