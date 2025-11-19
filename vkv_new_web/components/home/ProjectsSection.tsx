import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Stagger } from '@/components/animations/Stagger';
import { projects } from '@/data/projects';

export function ProjectsSection() {
  return (
    <Section bg="bg-background-main" id="projects">
      <Container className="py-16 md:py-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-semibold tracking-[0.01em]">Recent projects</h2>
          <Link href="/#projects" className="text-sm text-text-secondary hover:text-text-primary">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <Stagger baseDelay={0.04}>
            {projects.map((project) => (
              <Link 
                key={project.id} 
                href={`/carports/${project.model?.toLowerCase().replace(/\s+/g, '-') || '#'}`}
                className="project-card col-span-12 md:col-span-4"
              >
                <Card>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1 text-xs text-text-secondary backdrop-blur">
                      {project.meta}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-sm font-medium">{project.title}</div>
                    <div className="text-sm text-text-secondary">{project.meta}</div>
                  </div>
                </Card>
              </Link>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}


