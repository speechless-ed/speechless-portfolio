import { useId } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';

function describedBy(id, hint, error) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length ? ids.join(' ') : undefined;
}

function FieldShell({ id, label, hint, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint ? (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextField({ label, value, onChange, hint, error, type = 'text', placeholder, autoComplete }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        onChange={(e) => onChange(e.target.value)}
      />
    </FieldShell>
  );
}

export function TextAreaField({ label, value, onChange, hint, error, rows = 4 }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <textarea
        id={id}
        rows={rows}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        onChange={(e) => onChange(e.target.value)}
      />
    </FieldShell>
  );
}

export function SelectField({ label, value, onChange, options, hint }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint}>
      <select id={id} value={value} aria-describedby={describedBy(id, hint)} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function IconButton({ label, onClick, children, danger = false, disabled = false }) {
  return (
    <button
      type="button"
      className={danger ? 'icon-btn icon-btn--danger' : 'icon-btn'}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function move(items, index, delta) {
  const target = index + delta;
  if (target < 0 || target >= items.length) return items;
  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

// A list of short text values (features, tech tags, skills, paragraphs).
export function StringListEditor({ label, items, onChange, addLabel = 'Add item', placeholder, multiline = false, hint }) {
  const set = (i, value) => onChange(items.map((item, j) => (j === i ? value : item)));
  const remove = (i) => onChange(items.filter((_, j) => j !== i));

  return (
    <fieldset className="list-editor">
      <legend>{label}</legend>
      {hint ? <p className="field__hint">{hint}</p> : null}
      <ul>
        {items.map((item, i) => (
          <li key={i} className="list-editor__row">
            {multiline ? (
              <textarea
                rows={3}
                value={item}
                placeholder={placeholder}
                aria-label={`${label} ${i + 1}`}
                onChange={(e) => set(i, e.target.value)}
              />
            ) : (
              <input
                type="text"
                value={item}
                placeholder={placeholder}
                aria-label={`${label} ${i + 1}`}
                onChange={(e) => set(i, e.target.value)}
              />
            )}
            <div className="list-editor__actions">
              <IconButton label={`Move ${label} ${i + 1} up`} disabled={i === 0} onClick={() => onChange(move(items, i, -1))}>
                <ChevronUp size={16} aria-hidden="true" />
              </IconButton>
              <IconButton
                label={`Move ${label} ${i + 1} down`}
                disabled={i === items.length - 1}
                onClick={() => onChange(move(items, i, 1))}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </IconButton>
              <IconButton label={`Remove ${label} ${i + 1}`} danger onClick={() => remove(i)}>
                <Trash2 size={16} aria-hidden="true" />
              </IconButton>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn--outline btn--sm" onClick={() => onChange([...items, ''])}>
        <Plus size={16} aria-hidden="true" />
        {addLabel}
      </button>
    </fieldset>
  );
}

// A list of structured items (projects, skill groups, journey steps, values), each in its own card.
export function ItemListEditor({ items, onChange, createItem, itemTitle, renderItem, addLabel, itemNoun }) {
  const update = (i, patch) => onChange(items.map((item, j) => (j === i ? { ...item, ...patch } : item)));

  const remove = (i) => {
    const name = itemTitle(items[i]) || `this ${itemNoun}`;
    if (window.confirm(`Delete "${name}"? This only affects your draft until you publish.`)) {
      onChange(items.filter((_, j) => j !== i));
    }
  };

  return (
    <div className="item-list">
      {items.map((item, i) => (
        <section key={item.id} className="item-card" aria-label={itemTitle(item) || `New ${itemNoun}`}>
          <header className="item-card__header">
            <h3>{itemTitle(item) || `New ${itemNoun}`}</h3>
            <div className="list-editor__actions">
              <IconButton label={`Move ${itemTitle(item) || itemNoun} up`} disabled={i === 0} onClick={() => onChange(move(items, i, -1))}>
                <ChevronUp size={16} aria-hidden="true" />
              </IconButton>
              <IconButton
                label={`Move ${itemTitle(item) || itemNoun} down`}
                disabled={i === items.length - 1}
                onClick={() => onChange(move(items, i, 1))}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </IconButton>
              <IconButton label={`Delete ${itemTitle(item) || itemNoun}`} danger onClick={() => remove(i)}>
                <Trash2 size={16} aria-hidden="true" />
              </IconButton>
            </div>
          </header>
          <div className="item-card__body">{renderItem(item, (patch) => update(i, patch))}</div>
        </section>
      ))}
      <button type="button" className="btn btn--outline" onClick={() => onChange([...items, createItem()])}>
        <Plus size={16} aria-hidden="true" />
        {addLabel}
      </button>
    </div>
  );
}
