export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="page-header d-flex flex-wrap justify-content-between align-items-end gap-3">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="page-header__subtitle mb-0">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
