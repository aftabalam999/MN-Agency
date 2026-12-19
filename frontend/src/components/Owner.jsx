export const Avatar = ({ global, size = 'h-28 w-28 text-5xl', plain }) =>
  global.ownerPhoto ? (
    <img src={global.ownerPhoto} alt={global.owner} className={`${size} flex-none rounded-full object-cover`} />
  ) : (
    <span className={`${size} grid flex-none place-items-center rounded-full font-black text-white ${plain ? 'bg-mnplum' : 'bg-gradient-to-br from-mnpink to-mnorange'}`}>
      {String(global.owner || 'A')[0]}
    </span>
  );

export const OwnerCard = ({ global }) => (
  <div className="rounded-[28px] bg-white p-8 text-center shadow-[0_30px_60px_-40px_rgba(59,13,74,0.55)]">
    <div className="mx-auto mb-4 w-fit rounded-full ring-4 ring-white ring-offset-4 ring-offset-mnpink/30">
      <Avatar global={global} />
    </div>
    <h3 className="text-2xl font-black text-text-primary">{global.owner}</h3>
    <p className="text-text-secondary">{global.ownerTitle}</p>
  </div>
);
