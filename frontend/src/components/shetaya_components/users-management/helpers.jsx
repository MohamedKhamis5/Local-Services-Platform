/*
 * المكون (Component): StatTile, Modal
 * الوصف (Purpose): يوفر مكونات مساعدة لإحصاءات المستخدمين والنوافذ التفاعلية، ومنها StatTile وModal.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin/users
 * نقاط مهمة للشرح (Key Notes): props: StatTile(icon,color,title,value,note,noteColor); Modal(onClose,card,children,onSubmit)؛ تفاعلات: onClick, onSubmit.
 */
const StatTile = ({
  icon: Icon, color, title, value, note, noteColor }) => {
  const hasNote = note !== undefined;



  return (
    <div className="card p-4 flex items-center gap-3">
      <div
        className={
        "w-11 h-11 rounded-xl flex items-center justify-center text-xl " +
        color
        }
      >
        <Icon />
      </div>

      <div className={hasNote ? "flex-1" : undefined}>
        <div className="text-[11px] text-slate-600 dark:text-slate-400">
          {title}
        </div>

        {hasNote ?
        <div className="flex items-end justify-between gap-2">
            <span className="text-3xl font-extrabold leading-9">
              {value}
            </span>

            <span className={"text-[10px] " + noteColor}>
              {note}
            </span>
          </div> :

        <div className="text-3xl font-extrabold leading-9">
            {value}
          </div>
        }
      </div>
    </div>);

};


const Modal = ({ onClose, card, children, onSubmit }) => {
  const Box = onSubmit ? "form" : "div";
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <Box
        className={card}
        onClick={(e) => e.stopPropagation()}
        onSubmit={onSubmit}
        dir="rtl"
      >
        {children}
      </Box>
    </div>);

};
export { StatTile, Modal };