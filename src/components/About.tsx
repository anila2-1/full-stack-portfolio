import { Code2, Rocket, Users, Award } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Code2, value: '50+', label: 'Projects Completed' },
    { icon: Users, value: '30+', label: 'Happy Clients' },
    { icon: Award, value: '5+', label: 'Years Experience' },
    { icon: Rocket, value: '100%', label: 'Success Rate' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl flex items-center justify-center">
              <div className="text-white text-center">
                <Code2 size={80} className="mx-auto mb-4" />
                <p className="text-2xl font-bold">Full Stack Developer</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Crafting Digital Solutions
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              I'm a passionate Full Stack Web Developer with expertise in building
              modern, scalable web applications. With a strong foundation in both
              front-end and back-end technologies, I create seamless digital
              experiences that solve real-world problems.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              My approach combines clean code, intuitive design, and powerful
              functionality to deliver exceptional results. I stay current with
              the latest technologies and best practices to ensure every project
              meets the highest standards.
            </p>
            <p className="text-gray-600 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies,
              contributing to open-source projects, and sharing knowledge with
              the developer community.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all transform hover:scale-105"
              >
                <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
