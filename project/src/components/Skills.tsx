import { Code2, Globe, Gamepad2, Boxes, Clapperboard, Wrench } from 'lucide-react';
import { Section } from '@/components/Section';
import { Tag } from '@/components/Tag';

const categories = [
  { icon: Code2, name: 'Programming', skills: ['C#', 'C++', 'Python'] },
  { icon: Globe, name: 'Web Development', skills: ['HTML', 'CSS'] },
  { icon: Gamepad2, name: 'Game Development', skills: ['Unity', 'Unreal Engine'] },
  { icon: Boxes, name: '3D & Design', skills: ['Blender', 'Adobe Photoshop'] },
  { icon: Clapperboard, name: 'Video Production', skills: ['Adobe Premiere Pro', 'CapCut'] },
  { icon: Wrench, name: 'Development Tools', skills: ['Git', 'GitHub'] },
];

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools of My Craft">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <article
            key={category.name}
            className="group rounded-2xl border border-night-border bg-night-surface p-7 transition-all duration-300 hover:border-violet-glow/50 hover:shadow-glow"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-glow/10 text-violet-glow transition-colors duration-300 group-hover:bg-violet-glow/20">
              <category.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-base font-semibold text-ink-primary">
              {category.name}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Tag key={skill} label={skill} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
