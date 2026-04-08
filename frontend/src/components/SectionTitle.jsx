const SectionTitle = ({ title, pill, subtext }) => {
  return (
    <div className="ui-section-header">
      {pill && <span className="ui-pill">{pill}</span>}
      <h2 className="ui-heading">{title}</h2>
      {subtext && <p className="ui-subtext">{subtext}</p>}
    </div>
  );
};

export default SectionTitle;
