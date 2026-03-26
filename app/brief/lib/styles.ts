import { C } from "./colors";

/** Shared inline style presets used across sections. */
export const S = {
  headerLabel: {
    fontSize: 10,
    fontWeight: 500,
    color: C.purple500,
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
  } as const,

  card: {
    background: C.white,
    borderRadius: 10,
    border: `0.5px solid ${C.grayBorder}`,
    overflow: "hidden" as const,
  } as const,

  cardIvory: {
    background: C.ivory,
    borderRadius: 10,
    border: `0.5px solid ${C.grayBorder}`,
    overflow: "hidden" as const,
  } as const,

  smallBadge: {
    fontSize: 9,
    fontWeight: 500,
    padding: "1px 6px",
    borderRadius: 3,
  } as const,

  detailLabel: {
    fontSize: 10,
    fontWeight: 500,
    color: C.purple500,
    marginBottom: 3,
  } as const,
} as const;
