import { ListProjects } from '../api';

const Projects = () => {
  return (
    <>
      <div className="bg-base-300 pb-40" id="projects">
        <div className="container mx-auto px-2">
          <h1 className="text-center text-5xl font-semibold mb-6">Projects</h1>
          <p className="text-center text-base/snug mb-20 opacity-80">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {/* Kita akan looping */}
            {ListProjects.map((data) => (
              <div className="card bg-base-100 w-96 shadow-sm" key={data.id}>
                <figure>
                  <img src={data.img} alt="Shoes" />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{data.title}</h2>
                  <p>{data.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Projects;
