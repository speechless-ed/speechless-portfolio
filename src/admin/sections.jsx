import { PROJECT_STATUSES, makeId, percent } from '../utils/normalize';
import { emailError, urlError } from './validate';
import { ItemListEditor, SelectField, StringListEditor, TextAreaField, TextField } from './fields';

// Every editor receives `content` and `edit(mutator)`, where mutator changes a copy of the content.

export function IdentityEditor({ content, edit }) {
  const { site, hero } = content;
  return (
    <div className="panel__stack">
      <div className="group">
        <h3>Identity</h3>
        <TextField label="Brand name" value={site.brand} onChange={(v) => edit((d) => { d.site.brand = v; })} hint="Shown in the logo and nav." />
        <TextField label="Full name" value={site.fullName} onChange={(v) => edit((d) => { d.site.fullName = v; })} hint="Shown large on the homepage." />
      </div>
      <div className="group">
        <h3>Hero</h3>
        <TextField label="Eyebrow" value={hero.eyebrow} onChange={(v) => edit((d) => { d.hero.eyebrow = v; })} />
        <TextField label="Greeting" value={hero.greeting} onChange={(v) => edit((d) => { d.hero.greeting = v; })} />
        <TextField label="Headline" value={hero.headline} onChange={(v) => edit((d) => { d.hero.headline = v; })} />
        <TextAreaField label="Supporting text" value={hero.copy} rows={5} onChange={(v) => edit((d) => { d.hero.copy = v; })} />
        <TextField label="Primary button" value={hero.primaryCta} onChange={(v) => edit((d) => { d.hero.primaryCta = v; })} />
        <TextField label="Secondary button" value={hero.secondaryCta} onChange={(v) => edit((d) => { d.hero.secondaryCta = v; })} />
      </div>
    </div>
  );
}

export function AboutEditor({ content, edit }) {
  const { paragraphs, values } = content.about;
  return (
    <div className="panel__stack">
      <div className="group">
        <h3>About text</h3>
        <StringListEditor
          label="Paragraph"
          items={paragraphs}
          multiline
          addLabel="Add paragraph"
          onChange={(next) => edit((d) => { d.about.paragraphs = next; })}
        />
      </div>
      <div className="group">
        <h3>What drives my work</h3>
        <ItemListEditor
          items={values}
          itemNoun="value"
          addLabel="Add value"
          createItem={() => ({ id: makeId('value'), title: '', text: '' })}
          itemTitle={(v) => v.title}
          onChange={(next) => edit((d) => { d.about.values = next; })}
          renderItem={(v, patch) => (
            <>
              <TextField label="Title" value={v.title} onChange={(t) => patch({ title: t })} />
              <TextAreaField label="Short description" rows={2} value={v.text} onChange={(t) => patch({ text: t })} />
            </>
          )}
        />
      </div>
    </div>
  );
}

export function ProjectsEditor({ content, edit }) {
  return (
    <div className="panel__stack">
      <p className="panel__note">
        Leave a link blank if it doesn't exist yet. The button is simply hidden, so nothing is ever faked.
      </p>
      <ItemListEditor
        items={content.projects}
        itemNoun="project"
        addLabel="Add project"
        createItem={() => ({
          id: makeId('project'),
          name: '',
          status: 'Planned',
          progress: null,
          description: '',
          features: [],
          tech: [],
          repoUrl: '',
          demoUrl: '',
        })}
        itemTitle={(p) => p.name}
        onChange={(next) => edit((d) => { d.projects = next; })}
        renderItem={(p, patch) => (
          <>
            <TextField label="Project name" value={p.name} onChange={(v) => patch({ name: v })} />
            <SelectField
              label="Status"
              value={p.status}
              options={PROJECT_STATUSES}
              onChange={(v) => patch({ status: v })}
              hint="Be honest: use Concept, Planned, or Exploring until something is really built."
            />
            <TextAreaField label="Description" rows={3} value={p.description} onChange={(v) => patch({ description: v })} />
            <TextField
              label="Progress (%)"
              type="number"
              value={p.progress === null ? '' : String(p.progress)}
              hint="Optional whole number from 0 to 100. Leave blank to hide the progress bar. Only enter a number you can stand behind."
              onChange={(v) => {
                const n = Number(v);
                patch({ progress: v.trim() === '' || !Number.isFinite(n) ? null : percent(n) });
              }}
            />
            <StringListEditor label="Feature" items={p.features} addLabel="Add feature" onChange={(next) => patch({ features: next })} />
            <StringListEditor label="Technology" items={p.tech} addLabel="Add technology" onChange={(next) => patch({ tech: next })} />
            <TextField
              label="Code repository link"
              type="url"
              value={p.repoUrl}
              placeholder="https://github.com/…"
              error={urlError(p.repoUrl)}
              onChange={(v) => patch({ repoUrl: v })}
            />
            <TextField
              label="Live demo link"
              type="url"
              value={p.demoUrl}
              placeholder="https://…"
              error={urlError(p.demoUrl)}
              onChange={(v) => patch({ demoUrl: v })}
            />
          </>
        )}
      />
    </div>
  );
}

export function SkillsEditor({ content, edit }) {
  return (
    <div className="panel__stack">
      <p className="panel__note">List current skills and learning areas only. No percentages or ratings are shown on the site.</p>
      <ItemListEditor
        items={content.skills}
        itemNoun="category"
        addLabel="Add category"
        createItem={() => ({ id: makeId('skills'), category: '', items: [] })}
        itemTitle={(s) => s.category}
        onChange={(next) => edit((d) => { d.skills = next; })}
        renderItem={(s, patch) => (
          <>
            <TextField label="Category name" value={s.category} onChange={(v) => patch({ category: v })} />
            <StringListEditor label="Skill" items={s.items} addLabel="Add skill" onChange={(next) => patch({ items: next })} />
          </>
        )}
      />
    </div>
  );
}

export function JourneyEditor({ content, edit }) {
  return (
    <div className="panel__stack">
      <p className="panel__note">Only add a date or period if it is accurate. If you leave it blank, nothing is shown.</p>
      <ItemListEditor
        items={content.journey}
        itemNoun="step"
        addLabel="Add step"
        createItem={() => ({ id: makeId('journey'), title: '', period: '', description: '' })}
        itemTitle={(j) => j.title}
        onChange={(next) => edit((d) => { d.journey = next; })}
        renderItem={(j, patch) => (
          <>
            <TextField label="Title" value={j.title} onChange={(v) => patch({ title: v })} />
            <TextField label="Period (optional)" value={j.period} placeholder="e.g. 2024 to present" onChange={(v) => patch({ period: v })} />
            <TextAreaField label="Description" rows={3} value={j.description} onChange={(v) => patch({ description: v })} />
          </>
        )}
      />
    </div>
  );
}

export function ContactEditor({ content, edit }) {
  const { contact } = content;
  return (
    <div className="panel__stack">
      <div className="group">
        <h3>Contact</h3>
        <TextAreaField label="Invitation text" rows={4} value={contact.intro} onChange={(v) => edit((d) => { d.contact.intro = v; })} />
        <TextField
          label="Email address"
          type="email"
          autoComplete="off"
          value={contact.email}
          error={emailError(contact.email)}
          hint="Shown publicly on the site and used for the email button. Leave blank to hide."
          onChange={(v) => edit((d) => { d.contact.email = v; })}
        />
        <TextField
          label="LinkedIn link"
          type="url"
          value={contact.linkedin}
          placeholder="https://www.linkedin.com/in/…"
          error={urlError(contact.linkedin)}
          onChange={(v) => edit((d) => { d.contact.linkedin = v; })}
        />
        <TextField
          label="GitHub link"
          type="url"
          value={contact.github}
          placeholder="https://github.com/…"
          error={urlError(contact.github)}
          onChange={(v) => edit((d) => { d.contact.github = v; })}
        />
      </div>
    </div>
  );
}

export function SiteEditor({ content, edit }) {
  const { site, footer } = content;
  return (
    <div className="panel__stack">
      <div className="group">
        <h3>Footer</h3>
        <TextField label="Closing statement" value={footer.closing} onChange={(v) => edit((d) => { d.footer.closing = v; })} />
        <TextField label="Badge tagline" value={site.badgeTagline} onChange={(v) => edit((d) => { d.site.badgeTagline = v; })} />
        <TextField label="Motto" value={site.motto} onChange={(v) => edit((d) => { d.site.motto = v; })} />
      </div>
      <div className="group">
        <h3>Search and sharing</h3>
        <TextField label="Page title" value={site.title} onChange={(v) => edit((d) => { d.site.title = v; })} hint="Shown in the browser tab. For search engines and link previews, also update index.html." />
        <TextAreaField label="Description" rows={3} value={site.description} onChange={(v) => edit((d) => { d.site.description = v; })} />
      </div>
    </div>
  );
}
