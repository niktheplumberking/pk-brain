// Clean render entry for R3v3 / R10v3 only (the shared Root can be mid-edit by other threads).
import { registerRoot } from "remotion";
import { Root } from "./Root";
registerRoot(Root);
