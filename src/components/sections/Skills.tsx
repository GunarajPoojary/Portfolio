import { skills } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="border p-8 space-y-6">
      <h2>Skills</h2>

      <div className="space-y-4">
        {skills.map((category) => (
          <div key={category.category} className="border p-4 space-y-3">
            <p className="font-semibold">{category.category}</p>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill.name} className="border px-3 py-1 text-sm">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
