import { contact } from "@/lib/contact";
import { sections } from "@/lib/story";

const chapters = sections.filter((section) => section.index);

function Arrow() {
  return (
    <svg className="closing-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden>
      <path d="M3.5 12.5 L12.5 3.5" strokeWidth="1.2" />
      <path d="M6.5 3.5 H12.5 V9.5" strokeWidth="1.2" />
    </svg>
  );
}

export function Closing() {
  return (
    <div className="closing">
      <p className="eyebrow">The next chapter</p>
      <h2 className="display">
        <span>Let&apos;s build</span>
        <span>the unwritten</span>
      </h2>
      <a className="closing-mail" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <ul className="closing-links">
        <li>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <Arrow />
          </a>
        </li>
        <li>
          <a href={contact.github} target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
        </li>
        <li>
          <a href={contact.x} target="_blank" rel="noreferrer">
            X <Arrow />
          </a>
        </li>
      </ul>
      <footer className="site-footer">
        <p>© 2026 Devansh Indoriya</p>
        <p>Bengaluru, India</p>
        <nav aria-label="Chapters">
          {chapters.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              <span>{section.index}</span>
              {section.title[0]}
            </a>
          ))}
        </nav>
        <a className="to-top" href="#hero">
          Back to top
        </a>
      </footer>
    </div>
  );
}
