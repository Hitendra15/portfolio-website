/** Page section with its heading on the left and content on the right. */
export default function Section({ id, title, description, action, children }) {
  return (
    <section id={id} className="section">
      <div className="shell split">
        <div>
          <h2 className="title">{title}</h2>
          {description && <p className="mt-3 max-w-[46ch] text-muted">{description}</p>}
          {action && <div className="mt-5">{action}</div>}
        </div>
        <div className="reveal min-w-0">{children}</div>
      </div>
    </section>
  )
}
