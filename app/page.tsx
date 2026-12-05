import { Frame } from "@/components/frame";
import { Stage } from "@/components/stage";
import { sections } from "@/lib/story";

export default function Page() {
  return (
    <main>
      <div className="stack">
        {sections.map((section) => (
          <div key={section.id}>
            <Frame section={section} flow anchor />
            {section.beats.map((beat) => (
              <Frame key={beat.kicker} section={section} flow beat={beat} />
            ))}
          </div>
        ))}
      </div>
      <Stage />
    </main>
  );
}
