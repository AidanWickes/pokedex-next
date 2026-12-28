import { typeStyle } from "@/lib/pokemon";

const SIZES = {
  xs: "px-1.5 py-0.5 text-[0.6875rem] sm:px-2.5 sm:text-xs",
  sm: "px-2 py-0.5 text-xs sm:px-2.5",
  md: "px-3 py-1 text-sm",
};

// Printed in the type's solid ink with white lettering.
export default function TypeBadge({ type, size = "sm" }) {
  const { solid } = typeStyle(type);
  return (
    <span className={`inline-block rounded-full font-semibold capitalize text-white ${SIZES[size]} ${solid}`}>
      {type}
    </span>
  );
}
