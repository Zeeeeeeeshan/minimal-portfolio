import SectionBlock from "./SectionBlock";
import AnimatedAvatar from "./AnimatedAvatar";

const AboutSection = () => (
  <SectionBlock id="about" title="About me">
    <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
      <AnimatedAvatar />
      <div className="flex-1">
        <p className="body-text max-w-2xl">
          I am a Software Development Engineer specializing in full-stack development, backend architecture, and AI-driven applications. I focus on engineering scalable, high-performance systems that solve complex problems and deliver measurable impact.
        </p>
        <p className="body-text max-w-2xl mt-6">
          Whether building robust APIs, integrating machine learning pipelines, or scaling platforms to thousands of users, my approach remains the same: combining technical rigor with a deep commitment to shipping production-ready, results-driven products.
        </p>
      </div>
    </div>
  </SectionBlock>
);

export default AboutSection;
