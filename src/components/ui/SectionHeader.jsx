export default function SectionHeader({ index, title, subtitle }) {
  return (
    <div className="section-header">
      <span className="section-header__index">{index}</span>
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <span className="section-header__subtitle">{subtitle}</span>}
    </div>
  );
}