const Services = () => {
  return (
    <>
      <div className="bg-base-300 pb-40" id="services">
        <div className="container mx-auto px-2">
          <h1 className="text-center text-5xl font-semibold mb-6">Services</h1>
          <p className="text-center text-base/snug mb-20 opacity-80">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="card w-96 bg-base-100 card-lg shadow-sm">
              <div className="card-body">
                <h2 className="card-title">Premium 3D Assets</h2>
                <p className="text-base leading-8 opacity-80">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore ea minus eum alias, possimus nisi asperiores! In quod voluptatibus consequuntur.</p>
              </div>
            </div>

            <div className="card w-96 bg-base-100 card-lg shadow-sm">
              <div className="card-body">
                <h2 className="card-title">Ready to Use Model</h2>
                <p className="text-base leading-8 opacity-80">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore ea minus eum alias, possimus nisi asperiores! In quod voluptatibus consequuntur.</p>
              </div>
            </div>

            <div className="card w-96 bg-base-100 card-lg shadow-sm">
              <div className="card-body">
                <h2 className="card-title">Custom 3D Design</h2>
                <p className="text-base leading-8 opacity-80">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore ea minus eum alias, possimus nisi asperiores! In quod voluptatibus consequuntur.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
