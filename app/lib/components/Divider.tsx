export function Divider({ props }: { props: { label?: string | null } }) {
  return (
    <div className="flex items-center gap-3 my-1">
      <div className="flex-1 h-px bg-gray-200" />
      {props.label && <span className="text-xs text-gray-400 font-medium">{props.label}</span>}
      {props.label && <div className="flex-1 h-px bg-gray-200" />}
    </div>
  );
}
