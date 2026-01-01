import HeroImg from '/assets/images/hero.png';

const Hero = () => {
  return (
    <>
      <div className="hero bg-base-300 pt-40 pb-32">
        <div className="hero-content flex-col md:flex-row-reverse md:gap-20 gap-10">
          <img src={HeroImg} alt="Hero Img" className="md:w-full" />
          <div className="md:text-start text-center">
            <h1 className="lg:text-7xl/snug text-5xl/snug font-bold">
              Build With Us! <br /> 3D Renders{' '}
            </h1>
            <p className="py-6 text-base/loose opacity-80">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore iure accusantium qui laboriosam totam, recusandae pariatur quis expedita rem explicabo error facere quam sint animi! Tenetur eos iure odit officiis.
            </p>
            <a href="#projects" className="btn btn-warning text-white">
              Detail Project Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
