import { typeStyle } from "@/lib/pokemon";

const SIZES = { sm: "px-2 py-0.5 text-xs sm:px-2.5", md: "px-3 py-1 text-sm" };

export default function TypeBadge({ type, size = "sm" }) {
  const { soft, text } = typeStyle(type);
  return (
    <span className={`inline-block rounded-full font-semibold capitalize ${SIZES[size]} ${soft} ${text}`}>
      {type}
    </span>
  );
}
