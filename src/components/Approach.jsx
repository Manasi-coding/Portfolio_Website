import useScrollReveal from '../hooks/useScrollReveal';

export default function Approach() {
  const revealRef = useScrollReveal();

  return (
    <section id="approach" className="approach section" data-module-name="System Approach">
      <div className="container fade-up-scroll" ref={revealRef}>
        <h2 className="section-title">My Approach</h2>
        <div className="approach-content">
          <p className="section-desc fade-up-seq delay-1">
            My focus is machine learning systems, specifically how they evolve from experimental
            models into reliable, scalable production software. I work at the intersection of
            backend engineering and applied ML, where model design, infrastructure, and evaluation
            strategies converge to shape real-world performance.
          </p>
          <p className="section-desc fade-up-seq delay-2">
            I pay close attention to data pipelines, inference API design, and how latency and
            resource constraints influence architectural decisions. A performant model is necessary
            but insufficient; what matters is how it integrates into a system that remains stable
            and observable as complexity grows.
          </p>
          <p className="section-desc fade-up-seq delay-3">
            I approach technical problems from first principles, prioritizing clarity in data flow,
            disciplined evaluation, and clean system boundaries. Whether working with convolutional
            networks or optimizing retrieval pipelines, my goal is to build ML-driven systems that
            are measurable, maintainable, and built to scale. Good performance under pressure is
            rarely accidental, it is the result of intentional design decisions made early.
          </p>
        </div>
      </div>
    </section>
  );
}
